import { useMemo, useState } from 'react';
import AXAccordion from '@/reusables/ax-accordion/ax-accordion';
import AXButton from '@/reusables/ax-button/ax-button';
import AddOrEdit from './add-or-edit';
import Icon from '@/assets/icons';
import { SELECT_YES_NO_OPTIONS, SETTINGS_ITEM_VIEW_MODE } from '../../../global-config';
import { formatGMTDateTime } from '@/global';
import { deleteAnnouncements, fetchAnnouncementsAll } from './services';
import { I_Announcements } from './types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';
import { KEYS_PERMISSIONS } from '@/constants/keys-permissions';
import { usePermissions } from '@/hooks/permissions';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';

// region Main Component
export default function SettingsAnnouncements() {
  const { hasPermission } = usePermissions();

  const permitCreate = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE);
  const permitUpdate = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE);
  const permitDelete = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE);
  const hasRowActions = permitUpdate || permitDelete;

  // region TanStack Query
  const queryClient = useQueryClient();
  const { data: announcementAllData = [], isLoading, isFetching, isError } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.ANNOUNCEMENTS.ALL],
    queryFn: fetchAnnouncementsAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteAnnouncements(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [KEYS_CACHE_TAN_STACK.ANNOUNCEMENTS.ALL] });
    },
    onError: (error) => {
      console.log('Unable to delete announcement:');
      console.log(error.message);
    }
  });

  // State
  const [viewMode, setViewMode] = useState<SETTINGS_ITEM_VIEW_MODE>(SETTINGS_ITEM_VIEW_MODE.read);
  const [editItemId, setEditItemId] = useState<string | null>(null);

  const filteredAnnouncements: I_Announcements[] = useMemo(() => {
    if (!announcementAllData.length) return [];

    return announcementAllData
      .filter((item: I_Announcements) => item.id)
      .sort((a: I_Announcements, b: I_Announcements) => new Date(b.modified_at).getTime() - new Date(a.modified_at).getTime());
  }, [announcementAllData]);

  const editItemData = useMemo(
    () => filteredAnnouncements.find((item) => item.id === editItemId),
    [filteredAnnouncements, editItemId]
  );

  function handleAddClick() {
    setEditItemId(null);
    setViewMode(SETTINGS_ITEM_VIEW_MODE.create);
  }

  function handleEditClick(id: string) {
    setEditItemId(id);
    setViewMode(SETTINGS_ITEM_VIEW_MODE.update);
  }

  function handleCancel() {
    setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
    setEditItemId(null);
  }

  function handleDelete(id: string) {
    deleteMutation.mutate(id);
    setEditItemId(null);
    setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
  }

  return (
    <>
      {(isFetching || isLoading) && <AXPageLoader />}
      <div className="ax-flex ax-flex-col ax-gap-3">
        <div className="ax-flex ax-flex-wrap ax-items-center ax-justify-between ax-gap-2">
          <h3 className="ax-text-lg ax-font-semibold ax-text-primary ax-m-0">Announcements</h3>
          {permitCreate && (
            <AXButton propsLabel="Add" propsStartIcon={<Icon name="plus" size={20} />} propsSize="sm" propsClassName="ax-bg-primary ax-text-white ax-rounded-md ax-ps-1" onClick={handleAddClick} />
          )}
        </div>

        {viewMode === SETTINGS_ITEM_VIEW_MODE.create && (
          <AddOrEdit propsViewMode={viewMode} propsHandleCancel={handleCancel} />
        )}

        {viewMode === SETTINGS_ITEM_VIEW_MODE.update && editItemData && (
          <AddOrEdit propsViewMode={viewMode} propsItemData={editItemData} propsHandleCancel={handleCancel} />
        )}

        {isError && (
          <div className="ax-p-3 ax-rounded-lg ax-bg-danger-light ax-text-danger ax-text-sm ax-font-medium" role="alert">Unable to load Announcements. Please refresh and try again.</div>
        )}

        <div className="ax-flex ax-flex-col ax-gap-2 ax-mb-3">
          {filteredAnnouncements.length > 0 ? (
            filteredAnnouncements.map((item: I_Announcements) => {
              const modifiedBy = [item.modifier?.first_name, item.modifier?.last_name].filter(Boolean).join(' ') || '—';
              const modifiedDate = formatGMTDateTime(item.modified_at, true);

              return (
                <AXAccordion
                  key={item.id}
                  propsSize="sm"
                  propsIconPosition="right"
                  propsHeader={
                    <div className="ax-flex ax-flex-col sm:ax-grid sm:ax-grid-cols-2 lg:ax-flex lg:ax-flex-row lg:ax-items-center ax-w-full ax-min-w-0 ax-gap-2 sm:ax-gap-3 lg:ax-gap-4">
                      <div className="ax-flex ax-flex-col sm:ax-col-span-2 lg:ax-flex-1 ax-min-w-0">
                        <span className="ax-text-sm ax-font-semibold ax-text-primary">Title</span>
                        <span className="ax-text-sm ax-text-gray-700 ax-line-clamp-1" title={item.title}>{item.title}</span>
                      </div>
                      <div className="ax-flex ax-flex-col lg:ax-w-1/4 ax-min-w-0">
                        <span className="ax-text-sm ax-font-semibold ax-text-primary">Modified</span>
                        <span className="ax-text-sm ax-text-gray-700 ax-line-clamp-1" title={`${modifiedBy} | ${modifiedDate}`}>{modifiedBy} | {modifiedDate}</span>
                      </div>
                      <div className="ax-flex ax-flex-col ax-min-w-100">
                        <span className="ax-text-sm ax-font-semibold ax-text-primary">Is Archived</span>
                        <span className="ax-text-sm ax-text-gray-700 ax-line-clamp-1">{item.is_archived ? SELECT_YES_NO_OPTIONS.Yes : SELECT_YES_NO_OPTIONS.No}</span>
                      </div>
                    </div>
                  }
                  propsHeaderActions={
                    hasRowActions ? (
                      <>
                        {permitUpdate && (
                          <AXButton propsLabel="Edit" propsLabelClassName="sm:ax-hidden xl:ax-inline" propsStartIcon={<Icon name="pencil" size={12} />} propsSize="xs" propsClassName="ax-bg-gray-100 ax-text-gray-700 hover:ax-bg-gray-200 ax-rounded-md ax-gap-1" onClick={() => handleEditClick(item.id)} propsDisabled={viewMode === SETTINGS_ITEM_VIEW_MODE.update && editItemId === item.id} />
                        )}
                        {permitDelete && (
                          <AXButton propsLabel="Delete" propsLabelClassName="sm:ax-hidden xl:ax-inline" propsStartIcon={<Icon name="trash" size={12} />} propsSize="xs" propsClassName="ax-bg-danger-light ax-text-danger hover:ax-bg-danger hover:ax-text-white ax-rounded-md ax-gap-1" onClick={() => handleDelete(item.id)} propsLoading={deleteMutation.isPending && deleteMutation.variables === item.id} propsDisabled={deleteMutation.isPending} />
                        )}
                      </>
                    ) : undefined
                  }
                  propsBody={
                    <div className="ax-flex ax-flex-col ax-gap-3">
                      <div className="ax-flex ax-flex-col ax-gap-1">
                        <span className="ax-text-sm ax-font-semibold ax-text-primary">Description</span>
                        <div className="ax-text-sm ax-text-gray-700 ax-break-words ax-m-0" dangerouslySetInnerHTML={{ __html: item.description }} />
                      </div>

                      <div className="ax-flex ax-flex-col ax-gap-1">
                        <span className="ax-text-sm ax-font-semibold ax-text-primary">Expiry Date</span>
                        <span className="ax-text-sm ax-text-gray-700">{formatGMTDateTime(item.expiry_date)}</span>
                      </div>
                    </div>
                  }
                />
              );
            })
          ) : (!isError && <AXNoResults />)}
        </div>
      </div>
    </>
  );
}
