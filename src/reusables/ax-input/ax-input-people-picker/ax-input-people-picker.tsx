import { useEffect, useRef, useState } from 'react';
import AsyncSelect from 'react-select/async';
import { SingleValue } from 'react-select';

import '../ax-input-select/ax-input-select.css';
import AXInputLabel from '../ax-input-label/ax-input-label';
import { InputSelectRadius, InputSelectSize } from '../ax-input-select/ax-input-select';
import { I_UserSearchItem, searchUsers } from '@/services/user';

// region Types
export interface PeoplePickerOption {
  label: string;
  value: string;
  user: I_UserSearchItem;
}

export interface PeoplePickerProps {
  propsLabel?: string;
  propsValue?: string;
  propsInitialUser?: I_UserSearchItem | null;
  propsPlaceholder?: string;
  propsMandatory?: boolean;
  propsReadOnly?: boolean;
  propsClearable?: boolean;
  propsMinSearchLength?: number;
  propsLimit?: number;
  propsDebounceMs?: number;
  propsInputRadius?: InputSelectRadius;
  propsInputSize?: InputSelectSize;
  propsClassName?: string;
  propsInputClassName?: string;
  propsLabelClassName?: string;
  propsHasError?: boolean;
  propsErrorMessage?: string;
  propsOnChange?: (userId: string, user: I_UserSearchItem | null) => void;
}
// endregion

function getUserFullName(user: Pick<I_UserSearchItem, 'first_name' | 'last_name'>): string {
  return [user.first_name, user.last_name].filter(Boolean).join(' ').trim();
}

function getUserInitials(user: Pick<I_UserSearchItem, 'first_name' | 'last_name'>): string {
  return `${user.first_name?.[0] ?? ''}${user.last_name?.[0] ?? ''}`.toUpperCase() || '?';
}

function toOption(user: I_UserSearchItem): PeoplePickerOption {
  return {
    value: user.id,
    label: getUserFullName(user) || user.email || user.id,
    user,
  };
}

// region Main Component
export const AXInputPeoplePicker = ({
  propsLabel,
  propsValue,
  propsInitialUser = null,
  propsPlaceholder = 'Type at least 3 letters to search...',
  propsMandatory = false,
  propsReadOnly = false,
  propsClearable = true,
  propsMinSearchLength = 3,
  propsLimit = 10,
  propsDebounceMs = 350,
  propsInputRadius = 'md',
  propsInputSize = 'sm',
  propsClassName = '',
  propsInputClassName = '',
  propsLabelClassName = '',
  propsHasError = false,
  propsErrorMessage = '',
  propsOnChange,
}: PeoplePickerProps) => {
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const requestIdRef = useRef(0);

  const [selectedOption, setSelectedOption] = useState<PeoplePickerOption | null>(() =>
    propsInitialUser ? toOption(propsInitialUser) : null
  );

  useEffect(() => {
    if (!propsValue) {
      setSelectedOption(null);
      return;
    }
    if (propsInitialUser && propsInitialUser.id === propsValue) {
      setSelectedOption(toOption(propsInitialUser));
    }
  }, [propsValue, propsInitialUser]);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  const loadOptions = (inputValue: string): Promise<PeoplePickerOption[]> => {
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

    const trimmed = inputValue.trim();
    if (trimmed.length < propsMinSearchLength) {
      return Promise.resolve([]);
    }

    const currentRequestId = ++requestIdRef.current;

    return new Promise((resolve) => {
      debounceTimerRef.current = setTimeout(async () => {
        try {
          const users = await searchUsers(trimmed, propsLimit);
          if (currentRequestId !== requestIdRef.current) {
            resolve([]);
            return;
          }
          resolve(users.map(toOption));
        } catch (error) {
          console.log('Unable to search users:', error);
          resolve([]);
        }
      }, propsDebounceMs);
    });
  };

  const handleChange = (option: SingleValue<PeoplePickerOption>) => {
    setSelectedOption(option ?? null);
    propsOnChange?.(option?.value ?? '', option?.user ?? null);
  };

  return (
    <>
      <div className={propsClassName}>
        {propsLabel && (
          <AXInputLabel
            propsClassName={propsLabelClassName}
            propsLabel={propsLabel}
            propsMandatory={propsMandatory}
          />
        )}
        <div
          className={[
            'ax-select',
            `ax-select-radius-${propsInputRadius}`,
            `ax-select-size-${propsInputSize}`,
            propsInputClassName,
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <AsyncSelect<PeoplePickerOption, false>
            cacheOptions
            defaultOptions={false}
            loadOptions={loadOptions}
            value={selectedOption}
            onChange={handleChange}
            isClearable={propsClearable}
            isDisabled={propsReadOnly}
            placeholder={propsPlaceholder}
            noOptionsMessage={({ inputValue }) =>
              inputValue.trim().length < propsMinSearchLength
                ? `Type at least ${propsMinSearchLength} characters to search`
                : 'No users found'
            }
            loadingMessage={() => 'Searching users...'}
            formatOptionLabel={(option, { context }) => {
              if (context === 'value') {
                return <span>{option.label}</span>;
              }
              const meta = [option.user.designation, option.user.email].filter(Boolean).join(' • ');
              return (
                <div className="ax-flex ax-items-center ax-gap-2 ax-min-w-0 ax-w-full">
                  <span className="ax-inline-flex ax-items-center ax-justify-center ax-rounded-full ax-bg-primary-light ax-text-primary ax-text-xs ax-font-semibold ax-shrink-0 ax-w-6 ax-h-6">
                    {getUserInitials(option.user)}
                  </span>
                  <div className="ax-flex ax-flex-col ax-min-w-0">
                    <span className="ax-text-xs ax-font-semibold ax-line-clamp-1">{option.label}</span>
                    {meta && <span className="ax-text-xs ax-text-gray-500 ax-line-clamp-1">{meta}</span>}
                  </div>
                </div>
              );
            }}
            styles={
              propsHasError
                ? {
                    control: (base) => ({
                      ...base,
                      borderColor: '#dc2626',
                    }),
                  }
                : undefined
            }
            menuPosition="fixed"
            menuPlacement="auto"
            className={propsInputClassName}
            classNamePrefix="ax-react-select"
          />
        </div>
      </div>
      {propsHasError && propsErrorMessage && (
        <span className="ax-text-xs ax-font-semibold ax-text-danger ax-mt-1">{propsErrorMessage}</span>
      )}
    </>
  );
};

export default AXInputPeoplePicker;
