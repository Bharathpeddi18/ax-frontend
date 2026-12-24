import './calendar.css';
import '@fullcalendar/react/skeleton.css';
import '@fullcalendar/react/themes/breezy/theme.css';
import '@fullcalendar/react/themes/breezy/palettes/indigo.css';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/react/daygrid';
import timeGridPlugin from '@fullcalendar/react/timegrid';
import listPlugin from '@fullcalendar/react/list';
import breezyTheme from '@fullcalendar/react/themes/breezy';
import { I_Calendar } from './types';

export const AXCalendar = (props:any) => {
    return(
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
                events={props.eventsData}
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
                eventClick={props.onClickEvent}
              />
    )
}