
import { useMemo, useState } from 'react';

import Icon from '@/assets/icons';
import AXCard from '@/reusables/ax-card/ax-card';
import AXPageHeader from '@/reusables/ax-page-header/ax-page-header';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';

import { useQuery } from '@tanstack/react-query';
import { fetchCalendarAll } from './services';
import { EVENT_TYPE_CLASS, I_Calendar } from './types';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import ModalCalendarDetails from './modal-calendar-details';
import { AXCalendar } from './calendar';

export const PageCalendar = () => {
  const [selectedEvent, setSelectedEvent] = useState<I_Calendar | null>(null);

  const { data: calendarData = [], isLoading, isFetching } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.CALENDAR.ALL],
    queryFn: fetchCalendarAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1,
  });

  const events = useMemo(() => calendarData.map((item: I_Calendar) => ({
    id: item.id,
    title: item.title,
    start: item.start_date,
    end: item.end_date,
    allDay: item.is_all_day,
    className: EVENT_TYPE_CLASS[item.type],
    extendedProps: {
      description: item.description,
      type: item.type,
      location: item.location,
      recurrence_rule: item.recurrence_rule,
    },
  })), [calendarData]);

  return (
    <>
      {(isLoading || isFetching) && <AXPageLoader />}

      <AXPageHeader
        propsPageTitle="Calendar"
        propsLeftContent={
          <div className="ax-flex ax-items-center ax-gap-1">
            <Icon name="calendar-event-fill" size={20} className="ax-text-primary" />
            <h2 className="ax-text-lg ax-font-semibold ax-text-primary" tabIndex={0}>
              Calendar
            </h2>
          </div>
        }
      />

      <main className="ax-container ax-flex ax-flex-col ax-gap-3">
        <AXCard
          propsSize="lg"
          propsBodyClassName="ax-py-4"
          propsBody={
            <div className="ax-calendar">
              <AXCalendar
                eventsData={events}
                onClickEvent={(info:any) => {
                  const matched = calendarData.find(
                    (item: I_Calendar) => String(item.id) === String(info.event.id)
                  );
                  setSelectedEvent(matched ?? null);
                }}
              />
            </div>
          }
        />
      </main>

      <ModalCalendarDetails
        propsEvent={selectedEvent}
        propsOnClose={() => setSelectedEvent(null)}
      />
    </>
  );
};

export default PageCalendar;
