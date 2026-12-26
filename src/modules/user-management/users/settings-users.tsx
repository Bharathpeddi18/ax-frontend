import React, { useMemo, useState } from 'react';
import { getUserAll } from './services';
import { I_userDetails } from './types';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';
import { KEYS_PERMISSIONS } from '@/constants/keys-permissions';
import { usePermissions } from '@/hooks/permissions';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import AXCard from '@/reusables/ax-card/ax-card';
import { SELECT_YES_NO_OPTIONS, SETTINGS_ITEM_VIEW_MODE } from '../../../../global-config';

// region Main Component
export default function SettingsAnnouncements() {
  const { hasPermission } = usePermissions();

  const permitCreate = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE);
  const permitUpdate = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.UPDATE);
  const permitDelete = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE);

  // region TanStack Query
  const queryClient = useQueryClient();
  const { data: userAllData = [], isLoading, isFetching, isError } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.USER_MANAGEMENT.USER.ALL],
    queryFn: getUserAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1
  });

  // State
  const [viewMode, setViewMode] = useState<SETTINGS_ITEM_VIEW_MODE>(SETTINGS_ITEM_VIEW_MODE.read);
  const [editItemId, setEditItemId] = useState<string | null>(null);

  const filteredUsers: I_userDetails[] = useMemo(() => {
    if (!userAllData.length) return [];

    return userAllData
      .filter((item: I_userDetails) => item.id)
      .sort((a: I_userDetails, b: I_userDetails) => new Date(b.modified_at).getTime() - new Date(a.modified_at).getTime());
  }, [userAllData]);

  return (
    <>
      {(isFetching || isLoading) && <AXPageLoader />}
      <div className="ax-flex ax-flex-col ax-gap-3">
        <div className="ax-flex ax-flex-wrap ax-items-center ax-justify-between ax-gap-2">
          <h3 className="ax-text-lg ax-font-semibold ax-text-primary ax-m-0">Announcements</h3>
        </div>

        {isError && (
          <div className="ax-p-3 ax-rounded-lg ax-bg-danger-light ax-text-danger ax-text-sm ax-font-medium" role="alert">Unable to load Announcements. Please refresh and try again.</div>
        )}

        <div className="ax-flex ax-flex-col ax-gap-2 ax-mb-3">
          {filteredUsers.length > 0 ? (
              filteredUsers.map((item: I_userDetails) => {
                  return (
                      <React.Fragment key={item.id}>
                          <AXCard
                              propsSize="sm"
                              propsClassName="ax-shadow-sm ax-border ax-border-gray-200 ax-rounded-lg"
                              propsBodyClassName="ax-p-3 sm:ax-py-2 sm:ax-px-3 md:ax-px-4"
                              propsBody={
                                  <div className="ax-flex ax-flex-col sm:ax-flex-row sm:ax-items-center ax-justify-between ax-gap-3 lg:ax-gap-4">
                                      <div className="ax-flex ax-flex-col sm:ax-grid sm:ax-grid-cols-2 lg:ax-flex lg:ax-flex-row lg:ax-items-center ax-flex-1 ax-min-w-0 ax-gap-2 sm:ax-gap-3 lg:ax-gap-4">
                                          <div className="ax-flex ax-items-center ax-gap-2 lg:ax-flex-1 ax-min-w-0">
                                              <div className="ax-flex ax-flex-col ax-min-w-0">
                                                  <span className="ax-text-sm ax-font-semibold ax-text-primary">Name</span>
                                                  <span className="ax-text-sm ax-text-gray-700 ax-line-clamp-1">{item.first_name} {item.last_name}</span>
                                              </div>
                                          </div>
                                          <div className="ax-flex ax-flex-col ax-gap-1 ax-min-w-100">
                                              <span className="ax-text-sm ax-font-semibold ax-text-primary">Designation</span>
                                              <span className="ax-text-sm ax-text-gray-700 ax-line-clamp-1">{item.designation}</span>
                                          </div>
                                          <div className="ax-flex ax-flex-col ax-gap-1 ax-min-w-100">
                                              <span className="ax-text-sm ax-font-semibold ax-text-primary">Mobile Number</span>
                                              <span className="ax-text-sm ax-text-gray-700 ax-line-clamp-1">{item.mobile_number}</span>
                                          </div>
                                          <div className="ax-flex ax-flex-col ax-gap-1 ax-min-w-100">
                                              <span className="ax-text-sm ax-font-semibold ax-text-primary">Email</span>
                                              <span className="ax-text-sm ax-text-gray-700 ax-line-clamp-1">{item.email}</span>
                                          </div>
                                          <div className="ax-flex ax-flex-col ax-gap-1 ax-min-w-100">
                                              <span className="ax-text-sm ax-font-semibold ax-text-primary">Is Archived</span>
                                              <span className="ax-text-sm ax-text-gray-700 ax-line-clamp-1">{item.is_archived ? SELECT_YES_NO_OPTIONS.Yes : SELECT_YES_NO_OPTIONS.No}</span>
                                          </div>
                                      </div>
                                  </div>
                              }
                          />
                      </React.Fragment>
                  );
              })
          ) : (!isError && <AXNoResults />)}
        </div>
      </div>
    </>
  );
}
