import Icon from '@/assets/icons';
import AXButton from '@/reusables/ax-button/ax-button';
import AXCard from '@/reusables/ax-card/ax-card';
import AXBadge from '@/reusables/ax-mini-components/ax-badge/ax-badge';
import AxModalPopover from '@/reusables/ax-modal-popover/ax-modal-popover';
import { I_Calendar } from './types';
import { formatGMTDateTime } from '@/global';

const EVENT_TYPE_BADGE_THEME: Record<I_Calendar['type'], string> = {
  event: 'orange',
  meeting: 'purple',
  training: 'emerald',
  general: 'sky',
};

interface DetailsProps {
  propsEvent: I_Calendar | null;
  propsOnClose: () => void;
  propsCanUpdate?:boolean
  propsCanDelete?:boolean
  propsHandleDelete?: (id: string) => void
  propsHandleEdit?: (id: string) => void
}

export default function CalendarDetails({ propsEvent, propsOnClose, propsCanUpdate, propsCanDelete, propsHandleDelete, propsHandleEdit }: DetailsProps) {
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
      value: formatGMTDateTime(propsEvent.start_date, propsEvent.is_all_day),
    },
    {
      label: 'End',
      icon: 'clock-history' as const,
      value: formatGMTDateTime(propsEvent.end_date, propsEvent.is_all_day),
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
  ];

  return (
    <AxModalPopover propsSize="md" propsOpen={true} propsOnClose={propsOnClose}>
      <AXCard
        propsSize="md"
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
                  propsSize="md"
                  propsRadius="full"
                  propsTheme={EVENT_TYPE_BADGE_THEME[propsEvent.type] ?? 'default'}
                />
                {propsEvent.is_all_day && (
                  <AXBadge
                    propsLabel="All Day"
                    propsSize="md"
                    propsRadius="full"
                    propsTheme="primary"
                  />
                )}
              </div>
              <h4 className="ax-font-semibold ax-text-lg ax-m-0 ax-text-primary">
                {propsEvent.title}
              </h4>
            </div>
            
            <div className="ax-flex ax-items-center ax-gap-2 ax-flex-shrink-0 ax-ms-auto">
              {propsCanUpdate && <AXButton
                propsLabel="Edit"
                propsSize="sm"
                propsClassName="ax-bg-gray-100 ax-text-gray-700 hover:ax-bg-gray-200 ax-rounded-lg ax-px-3 ax-py-1"
                onClick={() => propsHandleEdit?.(propsEvent.id)}
              />}
              {propsCanDelete && <AXButton
                propsLabel="Delete"
                propsSize="sm"
                propsClassName="ax-bg-red-50 ax-text-red-danger hover:ax-bg-red-100 ax-rounded-lg ax-px-3 ax-py-1"
                onClick={() => propsHandleDelete?.(propsEvent.id)}
              />}
              <AXButton
                propsLabel="Close"
                propsSize="xs"
                propsLabelClassName="ax-hidden"
                propsStartIcon={<Icon name="x-lg" size={12} />}
                propsClassName="ax-bg-gray-100 ax-text-gray-700 hover:ax-bg-gray-200 ax-rounded-lg"
                onClick={propsOnClose}
              />
            </div>
          </div>
        }
        propsBody={
          <div className="ax-divide-y">
            {detailRows.map((item) => (
              <div
                key={item.label}
                className="ax-flex ax-flex-col sm:ax-flex-row ax-items-start ax-gap-1 sm:ax-gap-3 ax-py-2"
              >
                <div className="ax-flex ax-items-center ax-gap-2 ax-text-sm ax-font-semibold ax-text-gray-500 sm:ax-w-1/4 ax-flex-shrink-0">
                  <Icon name={item.icon} size={14} />
                  <span>{item.label}</span>
                </div>
                <div className="ax-text-sm ax-flex-1 ax-min-w-0">
                  {item.value}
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
