import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import Icon from '@/assets/icons';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import AXButton from '@/reusables/ax-button/ax-button';
import AXCard from '@/reusables/ax-card/ax-card';
import AXInputCheck from '@/reusables/ax-input/ax-input-check/ax-input-check';
import AXInputDate from '@/reusables/ax-input/ax-input-date/ax-input-date';
import AXInputSelect from '@/reusables/ax-input/ax-input-select/ax-input-select';
import AXInputText from '@/reusables/ax-input/ax-input-text/ax-input-text';
import AXInputTextArea from '@/reusables/ax-input/ax-input-text-area/ax-input-text-area';
import AxModalPopover from '@/reusables/ax-modal-popover/ax-modal-popover';
import { SETTINGS_ITEM_VIEW_MODE } from '../../../global-config';
import { createCalendar, updateCalendar } from './services';
import { I_Calendar } from './types';

interface AddOrEditProps {
  propsItemData?: I_Calendar | null;
  propsViewMode: SETTINGS_ITEM_VIEW_MODE;
  propsCanUpdate?: boolean;
  propsHandleCancel: () => void;
}

interface I_CalendarForm {
  type: I_Calendar['type'] | '';
  title: string;
  description: string;
  start_date: string;
  end_date: string;
  is_all_day: boolean;
  location: string;
}

const CALENDAR_TYPE_OPTIONS = [
  { label: 'Meeting', value: 'meeting' },
  { label: 'Training', value: 'training' },
  { label: 'Event', value: 'event' },
  { label: 'General', value: 'general' },
];

const toDateTimeLocalValue = (value?: Date | string): string => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  const parts = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).formatToParts(date);

  const getPart = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const hour = getPart('hour') === '24' ? '00' : getPart('hour');

  return `${getPart('year')}-${getPart('month')}-${getPart('day')}T${hour}:${getPart('minute')}`;
};


export default function AddOrEdit({
  propsItemData,
  propsViewMode,
  propsCanUpdate = true,
  propsHandleCancel,
}: AddOrEditProps) {
  const queryClient = useQueryClient();
  const isUpdateMode = propsViewMode === SETTINGS_ITEM_VIEW_MODE.update;

  const mutationCreate = useMutation({
    mutationFn: (data: Parameters<typeof createCalendar>[0]) => createCalendar(data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [KEYS_CACHE_TAN_STACK.CONTENT_MANAGEMENT.CALENDAR.ALL] });
      propsHandleCancel()
    },
    onError: (error) => {
      console.log('Unable to create Calendar Event:', error.message);
    },
  });

  const mutationUpdate = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Parameters<typeof updateCalendar>[1] }) =>
      updateCalendar(id, data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [KEYS_CACHE_TAN_STACK.CONTENT_MANAGEMENT.CALENDAR.ALL] });
      propsHandleCancel()
    },
    onError: (error) => {
      console.log('Unable to update Calendar Event:', error.message);
    },
  });

  const [formData, setFormData] = useState<I_CalendarForm>(() => ({
    type: propsItemData ? propsItemData.type : '',
    title: propsItemData ? propsItemData.title ?? '' : '',
    description: propsItemData ? propsItemData.description ?? '' : '',
    start_date: propsItemData ? toDateTimeLocalValue(propsItemData.start_date) : '',
    end_date: propsItemData ? toDateTimeLocalValue(propsItemData.end_date) : '',
    is_all_day: propsItemData ? Boolean(propsItemData.is_all_day) : false,
    location: propsItemData ? propsItemData.location ?? '' : '',
  }));

  const [formErrorData, setFormErrorData] = useState({
    type: false,
    title: false,
    start_date: false,
    end_date: false,
  });

  function validateForm() {
    const startDate = new Date(`${formData.start_date}:00+05:30`);
    const endDate = new Date(`${formData.end_date}:00+05:30`);

    const errors = {
      type: !formData.type,
      title: formData.title.trim() === '',
      start_date: !formData.start_date || Number.isNaN(startDate.getTime()),
      end_date:
        !formData.end_date ||
        Number.isNaN(endDate.getTime()) ||
        (!Number.isNaN(startDate.getTime()) && endDate.getTime() < startDate.getTime()),
    };

    setFormErrorData(errors);
    return !errors.type && !errors.title && !errors.start_date && !errors.end_date;
  }

  function handleSaveUpdate() {
    if (!validateForm()) return;

    const object = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      type: formData.type as I_Calendar['type'],
      start_date: new Date(`${formData.start_date}:00+05:30`),
      end_date: new Date(`${formData.end_date}:00+05:30`),
      is_all_day: formData.is_all_day,
      location: formData.location.trim(),
      recurrence_rule: propsItemData?.recurrence_rule ?? '',
    };

    if (propsViewMode === SETTINGS_ITEM_VIEW_MODE.create) {
      mutationCreate.mutate(object);
    }

    if (isUpdateMode && propsItemData?.id) {
      mutationUpdate.mutate({ id: propsItemData.id, data: object });
    }
  }

  return (
    <AxModalPopover propsSize="lg" propsOpen={true} propsOnClose={propsHandleCancel}>
      <AXCard
        propsSize="lg"
        propsClassName="ax-bg-transparent ax-border-none"
        propsHeaderClassName="ax-border-b ax-border-gray-200 ax-px-4 ax-py-3"
        propsBodyClassName="ax-p-4"
        propsFooterClassName="ax-border-t ax-border-gray-200 ax-px-4 ax-py-3"
        propsHeader={
          <div className="ax-flex ax-items-center ax-justify-between ax-w-full">
            <h4 className="ax-font-semibold ax-text-lg ax-m-0 ax-text-gray-800">
              {isUpdateMode ? 'Edit Event' : 'Add Event'}
            </h4>
            <AXButton
              propsLabel="Close"
              propsSize="xs"
              propsLabelClassName="ax-hidden"
              propsStartIcon={<Icon name="x-lg" size={12} />}
              propsClassName="ax-bg-gray-100 ax-text-gray-700 hover:ax-bg-gray-200 ax-rounded-lg"
              onClick={propsHandleCancel}
            />
          </div>
        }
        propsBody={
          <div className="ax-flex ax-flex-col ax-gap-4">
            <div className="ax-flex ax-flex-col sm:ax-flex-row ax-gap-4">
              <div className="ax-flex-1">
                <AXInputSelect
                  propsLabel="Type"
                  propsMandatory
                  propsClearable={false}
                  propsSearchable={false}
                  propsOptions={CALENDAR_TYPE_OPTIONS}
                  propsValue={formData.type}
                  propsHasError={formErrorData.type}
                  propsErrorMessage='Type is required'
                  propsOnChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      type: value as I_Calendar['type'] | '',
                    }))
                  }
                />
              </div>

              <div className="ax-flex-1">
                <AXInputText
                  propsId="calendarTitle"
                  propsLabel="Title"
                  propsMandatory
                  propsPlaceholder="Enter event title"
                  propsValue={formData.title}
                  propsOnChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  propsHasError={formErrorData.title}
                  propsErrorMessage="Title is required"
                />
              </div>
            </div>

            <AXInputTextArea
              propsId="calendarDescription"
              propsLabel="Description"
              propsPlaceholder="Enter event description"
              propsRows={3}
              propsValue={formData.description}
              propsOnChange={(e) =>
                setFormData((prev) => ({ ...prev, description: e.target.value }))
              }
            />

            <div className="ax-flex ax-flex-col sm:ax-flex-row ax-gap-4">
              <div className="ax-flex-1">
                <AXInputDate
                  propsId="calendarStartDate"
                  propsLabel="Start Date"
                  propsType="datetime-local"
                  propsMandatory
                  propsValue={formData.start_date}
                  propsOnChange={(e) =>
                    setFormData((prev) => ({ ...prev, start_date: e.target.value }))
                  }
                  propsHasError={formErrorData.start_date}
                  propsErrorMessage="Start date is required"
                />
              </div>

              <div className="ax-flex-1">
                <AXInputDate
                  propsId="calendarEndDate"
                  propsLabel="End Date"
                  propsType="datetime-local"
                  propsMandatory
                  propsMinDate={formData.start_date}
                  propsValue={formData.end_date}
                  propsOnChange={(e) =>
                    setFormData((prev) => ({ ...prev, end_date: e.target.value }))
                  }
                  propsHasError={formErrorData.end_date}
                  propsErrorMessage="End date must be after start date"
                />
              </div>
            </div>

            <AXInputText
              propsId="calendarLocation"
              propsLabel="Location"
              propsPlaceholder="Enter event location"
              propsValue={formData.location}
              propsOnChange={(e) =>
                setFormData((prev) => ({ ...prev, location: e.target.value }))
              }
            />

            <AXInputCheck
              propsId="calendarAllDay"
              propsLabel="All Day"
              propsChecked={formData.is_all_day}
              propsOnChange={(e) =>
                setFormData((prev) => ({ ...prev, is_all_day: e.target.checked }))
              }
            />
          </div>
        }
        propsFooter={
          <div className="ax-flex ax-items-center ax-justify-end ax-gap-3 ax-w-full">
            <div className="ax-flex ax-items-center ax-gap-3">
              <AXButton
                propsLabel="Cancel"
                propsSize="md"
                propsClassName="ax-bg-gray-100 hover:ax-bg-gray-200 ax-text-gray-700 ax-rounded-lg ax-px-4"
                onClick={propsHandleCancel}
              />
              {(!isUpdateMode || propsCanUpdate) && (
                <AXButton
                  propsLabel={isUpdateMode ? 'Update' : 'Save'}
                  propsSize="md"
                  propsLoading={mutationCreate.isPending || mutationUpdate.isPending}
                  propsClassName="ax-bg-primary ax-text-light hover:ax-opacity-90 ax-rounded-lg ax-px-4"
                  onClick={handleSaveUpdate}
                />
              )}
            </div>
          </div>
        }
      />
    </AxModalPopover>
  );
}
