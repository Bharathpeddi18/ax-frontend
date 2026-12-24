import Icon from '@/assets/icons';
import AXButton from '@/reusables/ax-button/ax-button';
import AXCard from '@/reusables/ax-card/ax-card';
import AXBadge from '@/reusables/ax-mini-components/ax-badge/ax-badge';
import AxModalPopover from '@/reusables/ax-modal-popover/ax-modal-popover';
import { I_userDetails } from '@/shared/types';
import { I_Calendar } from './types';

const EVENT_TYPE_BADGE_THEME: Record<I_Calendar['type'], string> = {
  event: 'orange',
  meeting: 'purple',
  training: 'emerald',
  general: 'sky',
};

interface ModalCalendarDetailsProps {
  propsEvent: I_Calendar | null;
  propsOnClose: () => void;
}

const formatEventDateTime = (value?: Date | string, dateOnly = false) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';

  if (dateOnly) {
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone: 'Asia/Kolkata',
    });
  }

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  });
};

const formatUserName = (user?: I_userDetails | null, fallback?: string) => {
  if (user) {
    const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ').trim();
    if (fullName) return fullName;
  }
  return fallback || '—';
};

export default function ModalCalendarDetails({
  propsEvent,
  propsOnClose,
}: ModalCalendarDetailsProps) {
  if (!propsEvent) return null;

  const detailRows = [
    {
      label: 'Type',
      icon: 'calendar-event' as const,
      value: <span className="ax-capitalize">{propsEvent.type}</span>,
    },
    {
      label: 'Description',
      icon: 'card-text' as const,
      value: (
        <span className="ax-whitespace-pre-wrap">
          {propsEvent.description || '—'}
        </span>
      ),
    },
    {
      label: 'Start',
      icon: 'clock' as const,
      value: formatEventDateTime(propsEvent.start_date, propsEvent.is_all_day),
    },
    {
      label: 'End',
      icon: 'clock-history' as const,
      value: formatEventDateTime(propsEvent.end_date, propsEvent.is_all_day),
    },
    {
      label: 'All Day',
      icon: 'calendar-day' as const,
      value: propsEvent.is_all_day ? 'Yes' : 'No',
    },
    {
      label: 'Location',
      icon: 'geo-alt' as const,
      value: propsEvent.location || '—',
    },
    {
      label: 'Recurrence',
      icon: 'arrow-repeat' as const,
      value: propsEvent.recurrence_rule || 'Does not repeat',
    },
    {
      label: 'Created By',
      icon: 'person' as const,
      value: `${formatUserName(propsEvent.creator, propsEvent.created_by)} • ${formatEventDateTime(propsEvent.created_at)}`,
    },
    {
      label: 'Last Updated',
      icon: 'person-check' as const,
      value: `${formatUserName(propsEvent.modifier, propsEvent.modified_by)} • ${formatEventDateTime(propsEvent.modified_at)}`,
    },
  ];

  return (
    <AxModalPopover
      propsSize="md"
      propsOpen={true}
      propsOnClose={propsOnClose}
    >
      <AXCard
        propsSize="lg"
        propsClassName="ax-bg-transparent ax-border-none"
        propsHeaderClassName="ax-border-b ax-border-gray-200 ax-px-4 ax-py-3"
        propsBodyClassName="ax-px-4 ax-py-2"
        propsFooterClassName="ax-border-t ax-border-gray-200 ax-px-4 ax-py-3"
        propsHeader={
          <div className="ax-flex ax-items-start ax-justify-between ax-gap-3 ax-w-full">
            <div className="ax-flex ax-flex-col ax-gap-2 ax-min-w-0">
              <div className="ax-flex ax-flex-wrap ax-items-center ax-gap-2">
                <AXBadge
                  propsLabel={<span className="ax-capitalize">{propsEvent.type}</span>}
                  propsSize="sm"
                  propsRadius="full"
                  propsTheme={EVENT_TYPE_BADGE_THEME[propsEvent.type] ?? 'default'}
                />
                {propsEvent.is_all_day && (
                  <AXBadge
                    propsLabel="All Day"
                    propsSize="sm"
                    propsRadius="full"
                    propsTheme="primary"
                  />
                )}
              </div>
              <h4 className="ax-font-semibold ax-text-lg ax-m-0 ax-text-primary">
                {propsEvent.title}
              </h4>
            </div>

            <button
              type="button"
              aria-label="Close"
              onClick={propsOnClose}
              className="ax-p-1 ax-rounded-md ax-text-gray-500 hover:ax-text-gray-700 hover:ax-bg-gray-100 ax-cursor-pointer ax-border-none ax-bg-transparent"
            >
              <Icon name="x-lg" size={16} />
            </button>
          </div>
        }
        propsBody={
          <div className="ax-divide-y">
            {detailRows.map((row) => (
              <div
                key={row.label}
                className="ax-flex ax-flex-col sm:ax-flex-row sm:ax-items-start ax-gap-1 sm:ax-gap-4 ax-py-3"
              >
                <div className="ax-flex ax-items-center ax-gap-2 ax-text-xs ax-font-semibold ax-text-gray-500 sm:ax-w-1/4 ax-flex-shrink-0">
                  <Icon name={row.icon} size={14} />
                  <span>{row.label}</span>
                </div>
                <div className="ax-text-sm ax-text-gray-800 ax-flex-1 ax-min-w-0">
                  {row.value}
                </div>
              </div>
            ))}
          </div>
        }
        propsFooter={
          <div className="ax-flex ax-items-center ax-justify-end ax-w-full">
            <AXButton
              propsLabel="Close"
              propsSize="md"
              propsClassName="ax-bg-gray-100 ax-text-gray-700 hover:ax-bg-gray-200 ax-rounded-lg ax-px-4"
              onClick={propsOnClose}
            />
          </div>
        }
      />
    </AxModalPopover>
  );
}
