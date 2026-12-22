import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/react/daygrid';
import classicTheme from '@fullcalendar/react/themes/classic';
import '@fullcalendar/react/skeleton.css';
import '@fullcalendar/react/themes/classic/theme.css';
import '@fullcalendar/react/themes/classic/palette.css';

import Icon from '@/assets/icons';
import AXButton from '@/ax-reusable-components/ax-button/ax-button';
import AXCard from '@/ax-reusable-components/ax-card/ax-card';

export const sampleCalendarEvents = [
    {
        id: "1",
        title: "Project Kickoff Meeting",
        start: "2026-12-23T09:00:00",
        end: "2026-12-23T10:00:00",
        backgroundColor: "#2563EB",
        borderColor: "#2563EB",
        extendedProps: {
            description: "Initial discussion about project scope and deliverables.",
            category: "Meeting",
            location: "Conference Room A",
            organizer: "John Smith",
            status: "Scheduled",
        },
    },
    {
        id: "2",
        title: "Policy Review",
        start: "2026-12-23T11:00:00",
        end: "2026-12-23T12:30:00",
        backgroundColor: "#9333EA",
        borderColor: "#9333EA",
        extendedProps: {
            description: "Review and update organizational policies.",
            category: "Policy",
            location: "Meeting Room B",
            organizer: "Sarah Johnson",
            status: "Scheduled",
        },
    },
    {
        id: "3",
        title: "Team Training Session",
        start: "2026-12-24T10:00:00",
        end: "2026-12-24T12:00:00",
        backgroundColor: "#16A34A",
        borderColor: "#16A34A",
        extendedProps: {
            description: "Technical training session for team members.",
            category: "Training",
            location: "Training Hall",
            organizer: "David Wilson",
            status: "Scheduled",
        },
    },
    {
        id: "4",
        title: "Christmas Holiday",
        start: "2026-12-25",
        allDay: true,
        backgroundColor: "#DC2626",
        borderColor: "#DC2626",
        extendedProps: {
            description: "Organization holiday.",
            category: "Holiday",
            status: "Approved",
        },
    },
    {
        id: "5",
        title: "Project Deadline",
        start: "2026-12-28",
        allDay: true,
        backgroundColor: "#EA580C",
        borderColor: "#EA580C",
        extendedProps: {
            description: "Final submission of project deliverables.",
            category: "Deadline",
            status: "Pending",
        },
    },
    {
        id: "6",
        title: "Stakeholder Meeting",
        start: "2026-12-29T14:00:00",
        end: "2026-12-29T15:30:00",
        backgroundColor: "#0891B2",
        borderColor: "#0891B2",
        extendedProps: {
            description: "Monthly stakeholder progress discussion.",
            category: "Meeting",
            location: "Board Room",
            organizer: "Michael Brown",
            status: "Scheduled",
        },
    },
    {
        id: "7",
        title: "Annual Performance Review",
        start: "2026-12-30T09:30:00",
        end: "2026-12-30T11:00:00",
        backgroundColor: "#4F46E5",
        borderColor: "#4F46E5",
        extendedProps: {
            description: "Annual employee performance evaluation.",
            category: "Review",
            location: "HR Department",
            organizer: "HR Team",
            status: "Scheduled",
        },
    },
    {
        id: "8",
        title: "New Year Preparation",
        start: "2026-12-31T13:00:00",
        end: "2026-12-31T14:00:00",
        backgroundColor: "#CA8A04",
        borderColor: "#CA8A04",
        extendedProps: {
            description: "Planning for upcoming year's activities.",
            category: "Planning",
            status: "Scheduled",
        },
    },
    {
        id: "9",
        title: "Weekly Team Meeting",
        start: "2027-01-04T10:00:00",
        end: "2027-01-04T11:00:00",
        backgroundColor: "#2563EB",
        borderColor: "#2563EB",
        extendedProps: {
            description: "Weekly team updates and discussions.",
            category: "Meeting",
            location: "Conference Room A",
            organizer: "John Smith",
            status: "Scheduled",
        },
    },
    {
        id: "10",
        title: "Quarterly Planning Workshop",
        start: "2027-01-06T09:00:00",
        end: "2027-01-06T16:00:00",
        backgroundColor: "#16A34A",
        borderColor: "#16A34A",
        extendedProps: {
            description: "Quarterly strategic planning workshop.",
            category: "Workshop",
            location: "Main Auditorium",
            organizer: "Management Team",
            status: "Scheduled",
        },
    },
];

export default function Calendar() {
  return (
    <div className="ax-flex ax-flex-col ax-gap-3">
      {/* Header section */}
      <div className="ax-flex ax-items-center ax-justify-between">
        <h3 className="ax-text-lg ax-font-semibold ax-text-primary ax-m-0">
          Calendar
        </h3>

        <AXButton
          propsLabel="Add"
          propsStartIcon={<Icon name="plus" size={20} />}
          propsSize="sm"
          propsClassName="ax-bg-primary ax-text-white ax-rounded-md ax-ps-1"
        />
      </div>

      {/* Calendar View */}
      <AXCard
        propsSize="md"
        propsClassName="ax-shadow-sm ax-border ax-border-gray-200 ax-rounded-xl ax-bg-white ax-transition-all"
        propsBodyClassName="ax-px-4 ax-py-4"
        propsBody={
          <FullCalendar
            plugins={[dayGridPlugin, classicTheme]}
            initialView="dayGridMonth"
            height="auto"
            events={sampleCalendarEvents}
          />
        }
      />
    </div>
  );
}
