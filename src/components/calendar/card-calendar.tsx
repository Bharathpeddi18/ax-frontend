
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

import AXCard from '@/reusables/ax-card/ax-card';
import { KEYS_ROUTER } from '@/constants/keys-routes';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';

import { fetchCalendarAll } from './services';
import { I_Calendar } from './types';

export enum CALENDAR_TYPES {
  general = 'general',
  events = 'events',
  meetings = 'meetings',
  trainings = 'trainings',
}

const getDate = (date: string) => {
  const d = new Date(date);

  return {
    day: d.toLocaleDateString('en-IN', { day: '2-digit', timeZone: 'Asia/Kolkata' }),
    month: d.toLocaleDateString('en-IN', { month: 'short', timeZone: 'Asia/Kolkata' }).toUpperCase(),
  };
};

export const CardCalendar = () => {
  const { data: calendarData = [] } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.CALENDAR.ALL],
    queryFn: fetchCalendarAll,
    staleTime: 5 * 60 * 1000,
  });

  const events = useMemo(() => {
    return [...calendarData]
      .filter((event: I_Calendar) => new Date(event.end_date).getTime() >= Date.now())
      .sort((a: I_Calendar, b: I_Calendar) =>
        new Date(a.start_date).getTime() - new Date(b.start_date).getTime()
      )
      .slice(0, 3);
  }, [calendarData]);

  return (
    <AXCard
      propsSize="lg"
      propsHeaderClassName="ax-pt-2 ax-pb-0"
      propsBodyClassName="ax-pt-0"
      propsHeader={
        <div className="ax-flex ax-items-center ax-gap-1">
          <h3 className="ax-text-md ax-font-semibold ax-title-border ax-title-border-primary" tabIndex={0}>
            Calendar
          </h3>
          <div className="ax-flex ax-items-center ax-ms-auto">
            <Link to={KEYS_ROUTER.CALENDAR} className="ax-text-xs ax-font-semibold ax-text-primary hover:ax-underline">
              View All
            </Link>
          </div>
        </div>
      }
      propsBody={
        <>
          <div className="ax-text-md ax-flex ax-flex-wrap ax-items-center ax-gap-4 ax-py-3">
            <div className="ax-relative ax-ps-3 ax-legend ax-legend-md ax-legend-orange">Event</div>
            <div className="ax-relative ax-ps-3 ax-legend ax-legend-md ax-legend-purple">Meeting</div>
            <div className="ax-relative ax-ps-3 ax-legend ax-legend-md ax-legend-mint">Training</div>
            <div className="ax-relative ax-ps-3 ax-legend ax-legend-md ax-legend-sky">General</div>
          </div>

          <div className="ax-flex ax-flex-col ax-gap-2">
            {events.map((event: I_Calendar) => {
              const date = getDate(String(event.start_date));
              return (
                <div key={event.id} className="ax-flex ax-items-center ax-gap-3 ax-p-2 ax-border ax-rounded-xl">
                  <div className="ax-flex ax-flex-col ax-items-center ax-justify-center ax-w-12 ax-h-12 ax-rounded-lg ax-bg-primary-light ax-flex-shrink-0">
                    <span className="ax-text-md ax-font-bold ax-text-primary">{date.day}</span>
                    <span className="ax-text-xs ax-font-semibold ax-text-gray-500">{date.month}</span>
                  </div>

                  <div className="ax-flex-1 ax-min-w-0">
                    <Link to={KEYS_ROUTER.CALENDAR} className={`ax-text-sm ax-font-semibold ax-mb-1 ax-truncate
                        ${event.type==='event' ? 'ax-text-orange' : ''}
                        ${event.type==='meeting' ? 'ax-text-purple' : ''}
                        ${event.type==='training' ? 'ax-text-mint' : ''}
                        ${event.type==='general' ? 'ax-text-sky' : ''}    
                    `}>
                      {event.title}
                    </Link>
                    <p className="ax-m-0 ax-line-clamp-1 ax-text-xs ax-text-gray-500">
                      {event.description}
                    </p>
                    <div className="ax-flex ax-flex-wrap ax-items-center ax-gap-1 ax-mt-1 ax-text-xs ax-text-gray-500">
                      <span>{event.location || 'No location'}</span>
                      <span>|</span>
                      <span>
                        {event.is_all_day
                          ? 'All day'
                          : new Date(event.start_date).toLocaleTimeString('en-IN', {
                              hour: '2-digit',
                              minute: '2-digit',
                              timeZone: 'Asia/Kolkata',
                            })}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      }
    />
  );
};

export default CardCalendar;
