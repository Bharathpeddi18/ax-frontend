
import { useMemo } from 'react';

import './calendar.css';
import '@fullcalendar/react/skeleton.css';
import '@fullcalendar/react/themes/breezy/theme.css';
import '@fullcalendar/react/themes/breezy/palettes/indigo.css';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/react/daygrid';
import timeGridPlugin from '@fullcalendar/react/timegrid';
import listPlugin from '@fullcalendar/react/list';
import breezyTheme from '@fullcalendar/react/themes/breezy';

import Icon from '@/assets/icons';
import AXCard from '@/reusables/ax-card/ax-card';
import AXPageHeader from '@/reusables/ax-page-header/ax-page-header';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';

import { useQuery } from '@tanstack/react-query';
import { fetchCalendarAll } from './services';
import { I_Calendar } from './types';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';

export const PageCalendar = () => {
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
              <FullCalendar
                plugins={[
                  breezyTheme,
                  dayGridPlugin,
                  timeGridPlugin,
                  listPlugin,
                ]}
                initialView="dayGridMonth"
                initialDate={new Date()}
                headerToolbar={{
                  left: 'prev,next today',
                  center: 'title',
                  right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek',
                }}
                buttons={{
                  today: { text: 'Today' },
                  dayGridMonth: { text: 'Month' },
                  timeGridWeek: { text: 'Week' },
                  timeGridDay: { text: 'Day' },
                  listWeek: { text: 'Agenda' },
                }}
                events={events}
                height="auto"
                timeZone="Asia/Kolkata"
                firstDay={1}
                nowIndicator
                allDaySlot
                slotMinTime="07:00:00"
                slotMaxTime="20:00:00"
                slotDuration="00:30:00"
                scrollTime="08:00:00"
                dayMaxEvents
                eventDisplay="block"
                editable={false}
                selectable={false}
                eventClick={(info) => {
                  console.log('Selected event:', info.event);
                }}
              />
            </div>
          }
        />
      </main>
    </>
  );
};

export default PageCalendar;
