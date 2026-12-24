
import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import './calendar.css';
import '@fullcalendar/react/skeleton.css';
import '@fullcalendar/react/themes/breezy/theme.css';
import '@fullcalendar/react/themes/breezy/palettes/indigo.css';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/react/daygrid';
import timeGridPlugin from '@fullcalendar/react/timegrid';
import listPlugin from '@fullcalendar/react/list';
import breezyTheme from '@fullcalendar/react/themes/breezy';

import { fetchCalendarAll } from './services';
import { EVENT_TYPE_CLASS, I_Calendar } from './types';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';
import ModalCalendarDetails from './modal-calendar-details';
import { AXCalendar } from './calendar';

const SettingsCalendar = () => {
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

  const events = useMemo(() => {
    return calendarData.map((item: I_Calendar) => ({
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
    }));
  }, [calendarData]);

  return (
    <>
      {(isLoading || isFetching) && <AXPageLoader />}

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

      <ModalCalendarDetails
        propsEvent={selectedEvent}
        propsOnClose={() => setSelectedEvent(null)}
      />
    </>
  );
};

export default SettingsCalendar;
