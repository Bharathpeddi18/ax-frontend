import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import Icon from '@/assets/icons';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { KEYS_PERMISSIONS } from '@/constants/keys-permissions';
import { usePermissions } from '@/hooks/permissions';
import AXButton from '@/reusables/ax-button/ax-button';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';
import { SETTINGS_ITEM_VIEW_MODE } from '../../../global-config';
import AddOrEdit from './add-or-edit';
import { AXCalendar } from './calendar';
import CalendarDetails from './calendar-details';
import { deleteCalendar, fetchCalendarAll } from './services';
import { I_Calendar } from './types';

const SettingsCalendar = () => {
  const { hasPermission } = usePermissions();
  const permitCreate = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE);
  const permitUpdate = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE);
  const permitDelete = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE);

  const [viewMode, setViewMode] = useState<SETTINGS_ITEM_VIEW_MODE>(SETTINGS_ITEM_VIEW_MODE.read);
  const [selectedEvent, setSelectedEvent] = useState<I_Calendar | null>(null);

  const queryClient = useQueryClient()
  const { data: calendarData = [], isLoading, isFetching } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.CONTENT_MANAGEMENT.CALENDAR.ALL],
    queryFn: fetchCalendarAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1,
  });

  const mutationDelete = useMutation({
    mutationFn: (id: string) => deleteCalendar(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [KEYS_CACHE_TAN_STACK.CONTENT_MANAGEMENT.CALENDAR.ALL] });
      handleCancel();
    },
    onError: (error) => {
      console.log('Unable to delete Calendar Event:', error.message);
    },
  });

  const events = useMemo(() => {
    return calendarData.map((item: I_Calendar) => ({
      id: item.id,
      title: item.title,
      start: item.start_date,
      end: item.end_date,
      allDay: item.is_all_day,
      className: `ax-calendar-type-${item.type}`,
      extendedProps: {
        description: item.description,
        type: item.type,
        location: item.location,
        recurrence_rule: item.recurrence_rule,
      },
    }));
  }, [calendarData]);

  const handleAddClick = () => {
    setSelectedEvent(null);
    setViewMode(SETTINGS_ITEM_VIEW_MODE.create);
  };

  const handleEventClick = (info: { event: { id: string } }) => {
    const matched = calendarData.find(
      (item: I_Calendar) => String(item.id) === String(info.event.id)
    );
    if (!matched) return;

    setSelectedEvent(matched);
    setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
  };

  const handleCancel = () => {
    setSelectedEvent(null);
    setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
  };

  function handleDelete(id: string) {
    mutationDelete.mutate(id);
    setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
  }

  function handleEdit(id: string) {
    const matched = calendarData.find(
      (item: I_Calendar) => String(item.id) === String(id)
    );
    if (!matched) return;

    setSelectedEvent(matched);
    setViewMode(SETTINGS_ITEM_VIEW_MODE.update);
  }

  return (
    <>
      {(isLoading || isFetching) && <AXPageLoader />}
      <div className="ax-flex ax-flex-col ax-gap-3">
        <div className="ax-flex ax-items-center ax-justify-between">
          <h3 className="ax-text-lg ax-font-semibold ax-text-primary ax-m-0">Calendar</h3>
          {permitCreate && (
            <AXButton
              propsLabel="Add"
              propsStartIcon={<Icon name="plus" size={20} />}
              propsSize="sm"
              propsClassName="ax-bg-primary ax-text-light ax-rounded-md ax-ps-1"
              onClick={handleAddClick}
            />
          )}
        </div>
        <div className="ax-calendar">
          <AXCalendar eventsData={events} onClickEvent={handleEventClick} />
        </div>
      </div>

      {viewMode === SETTINGS_ITEM_VIEW_MODE.create && (
        <AddOrEdit
          propsViewMode={SETTINGS_ITEM_VIEW_MODE.create}
          propsHandleCancel={handleCancel}
        />
      )}

      {viewMode === SETTINGS_ITEM_VIEW_MODE.update && selectedEvent && (
        <AddOrEdit
          key={selectedEvent.id}
          propsItemData={selectedEvent}
          propsViewMode={SETTINGS_ITEM_VIEW_MODE.update}
          propsCanUpdate={permitUpdate}
          propsHandleCancel={handleCancel}
        />
      )}

      {viewMode === SETTINGS_ITEM_VIEW_MODE.read && (
        <CalendarDetails
          propsEvent={selectedEvent}
          propsOnClose={handleCancel}
          propsCanUpdate={permitUpdate}
          propsCanDelete={permitDelete}
          propsHandleDelete={handleDelete}
          propsHandleEdit={handleEdit}
        />
      )}
    </>
  );
};

export default SettingsCalendar;
