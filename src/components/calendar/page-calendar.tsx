import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/react/daygrid';
import classicTheme from '@fullcalendar/react/themes/classic';
import '@fullcalendar/react/skeleton.css';
import '@fullcalendar/react/themes/classic/theme.css';
import '@fullcalendar/react/themes/classic/palette.css';

import Icon from '@/assets/icons';
import AXCard from '@/reusables/ax-card/ax-card';
import AXPageHeader from '@/reusables/ax-page-header/ax-page-header';
import { sampleCalendarEvents } from './settings-calendar';

// region Main Component
export const PageCalendar = () => {
  return (
    <>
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
            <FullCalendar
              plugins={[dayGridPlugin, classicTheme]}
              initialView="dayGridMonth"
              height="auto"
              events={sampleCalendarEvents}
            />
          }
        />
      </main>
    </>
  );
};

export default PageCalendar;
