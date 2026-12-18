import React, { useContext, useMemo, useState } from 'react';
import AXButton from '@/ax-reusable-components/ax-button/ax-button';
import AXCard from '@/ax-reusable-components/ax-card/ax-card';
import AddOrEdit from './add-or-edit';



import Icon from '@/assets/icons';
import { SETTINGS_ITEM_VIEW_MODE } from '../../../../../global-config';
import { formatDateToString } from '@/global';
import { deleteAnnouncements, fetchAllAnnouncements } from './services';
import { I_Announcement } from './types';
import { userContext } from '@/contexts/user-context';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import AXPageLoader from '@/ax-reusable-components/ax-page-loader/ax-page-loader';
import { PERMISSIONS } from '@/constants/permissions';
import { usePermissions } from '@/hooks/permissions';

// region Main Component
export default function Announcements() {
  const { userData } = useContext(userContext)
  const { hasPermission } = usePermissions()

  const permitCreate = hasPermission(PERMISSIONS.ANNOUNCEMENT_CREATE)
  const permitRead = hasPermission(PERMISSIONS.ANNOUNCEMENT_READ)
  const permitUpdate = hasPermission(PERMISSIONS.ANNOUNCEMENT_UPDATE)
  const permitDelete = hasPermission(PERMISSIONS.ANNOUNCEMENT_DELETE)

  // region tanstack
  const queryClient = useQueryClient()
  const { data: announcementAllData, isLoading, isFetching } = useQuery({
    queryKey: ['announcements'],
    queryFn: fetchAllAnnouncements,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteAnnouncements(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['announcements'] })
    },
    onError: (error) => {
      console.log('Unable to delete announcement:')
      console.log(error.message)
    }
  })

  // State
  const [viewMode, setViewMode] = useState<SETTINGS_ITEM_VIEW_MODE>(SETTINGS_ITEM_VIEW_MODE.read);
  const [editItemId, setEditItemId] = useState<string | null>(null);

  const filteredAnnouncements: I_Announcement[] = useMemo(() => {
    if (announcementAllData && announcementAllData.length > 0) {
      return announcementAllData.filter((item: I_Announcement) => item.id)
    }
    else {
      return []
    }
  }, [announcementAllData])

  function handleAddClick() {
    setEditItemId(null);
    setViewMode(SETTINGS_ITEM_VIEW_MODE.create);
  };

  function handleEditClick(id: string) {
    setEditItemId(id);
    setViewMode(SETTINGS_ITEM_VIEW_MODE.update);
  };

  function handleCancel() {
    setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
    setEditItemId(null);
  }

  function handleDelete(id: string) {
    deleteMutation.mutate(id)
    setEditItemId(null);
    setViewMode(SETTINGS_ITEM_VIEW_MODE.read);
  };

  return (
    <>
      {(isFetching || isLoading) && <AXPageLoader />}
      <div className="ax-flex ax-flex-col ax-gap-3">
        {/* Header section */}
        <div className="ax-flex ax-items-center ax-justify-between">
          <h3 className="ax-text-lg ax-font-semibold ax-text-primary ax-m-0">Announcements</h3>
          {permitCreate &&
            <AXButton
              propsLabel="Add"
              propsStartIcon={<Icon name='plus' size={20} />}
              propsSize="sm"
              propsClassName="ax-bg-primary ax-text-white ax-rounded-md ax-ps-1"
              onClick={handleAddClick}
            />}
        </div>

        {/* Conditionally render Add form at the top */}
        {viewMode === SETTINGS_ITEM_VIEW_MODE.create && (
          <AddOrEdit propsViewMode={viewMode} propsHandleCancel={handleCancel} />
        )}

        {/* Main Content Area / List View */}
        <div className="ax-flex ax-flex-col ax-gap-4">
          {permitRead && filteredAnnouncements.length > 0 ? (
            filteredAnnouncements.map((ann: I_Announcement) => (
              <React.Fragment key={ann.id}>
                {/* Display Card */}
                <AXCard
                  propsSize="md"
                  propsClassName='ax-shadow-sm ax-border ax-border-gray-200 ax-rounded-xl ax-bg-white ax-transition-all'
                  propsHeaderClassName="ax-border-b ax-border-gray-200 ax-px-4 ax-py-3 ax-bg-gray-50 ax-rounded-t-xl"
                  propsBodyClassName="ax-px-4 ax-py-4"
                  propsFooterClassName="ax-border-t ax-border-gray-200 ax-px-4 ax-py-3"
                  propsHeader={
                    <div className="ax-flex ax-items-center ax-justify-between ax-w-full">
                      <h5 className="ax-font-semibold ax-text-lg ax-m-0 ax-text-gray-800">{ann.title}</h5>
                    </div>
                  }
                  propsBody={
                    <div className="ax-flex ax-flex-col ax-gap-2">
                      <div className="ax-text-gray-700 ax-text-sm ax-m-0" dangerouslySetInnerHTML={{ __html: ann.description }} />
                      <div className="ax-text-xs ax-text-gray-500 ax-mt-2">
                        <span className="ax-font-semibold">Expiry Date:</span> {formatDateToString(ann.expiry_date, 'datetime')}
                      </div>
                      <div className="ax-text-xs ax-text-gray-500 ax-mt-2">
                        <span className="ax-font-semibold">Modified by:</span> {ann.modifier?.first_name} {ann.modifier?.last_name} | {formatDateToString(ann.modified_at, 'datetime')}
                      </div>
                    </div>

                  }
                  propsFooter={
                    <div className="ax-flex ax-items-center ax-gap-2 ax-justify-end ax-w-full">
                      {permitUpdate && <AXButton
                        propsLabel="Edit"
                        propsSize="sm"
                        propsClassName="ax-bg-gray-100 ax-text-gray-700 hover:ax-bg-gray-200 ax-rounded-lg ax-px-3 ax-py-1"
                        onClick={() => handleEditClick(ann.id)}
                        propsDisabled={viewMode === SETTINGS_ITEM_VIEW_MODE.update && editItemId === ann.id}
                      />}
                      {permitDelete && <AXButton
                        propsLabel="Delete"
                        propsSize="sm"
                        propsClassName="ax-bg-red-50 ax-text-red-danger hover:ax-bg-red-100 ax-rounded-lg ax-px-3 ax-py-1"
                        onClick={() => handleDelete(ann.id)}
                      />}
                    </div>
                  }
                />

                {/* Conditionally render Edit form immediately below the card */}
                {viewMode === SETTINGS_ITEM_VIEW_MODE.update && editItemId === ann.id && (
                  <div className="ax-pl-6 ax-border-l-2 ax-border-primary ax-ml-4 ax-my-2">
                    <AddOrEdit propsViewMode={viewMode} propsItemData={ann} propsHandleCancel={handleCancel} />
                  </div>
                )}
              </React.Fragment>
            ))
          ) : (
            <div className="ax-text-gray-500 ax-py-8 ax-text-center ax-bg-gray-50 ax-rounded-xl">
              No active announcements found.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
