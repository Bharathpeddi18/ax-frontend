import { KEYS_CACHE_TAN_STACK } from "@/constants/keys-cache-tan-stack";
import AXNoResults from "@/reusables/ax-no-results/ax-no-results";
import AXTabsVertical, { TabItem } from "@/reusables/ax-tabs-vertical/ax-tabs-vertical";
import { useEffect, useMemo, useState } from "react";
import { getUserAll } from "./users/services";
import { useQuery } from "@tanstack/react-query";
import AXCard from "@/reusables/ax-card/ax-card";
import { I_userDetails } from "./users/types";
import { SELECT_YES_NO_OPTIONS } from "../../../global-config";
import { getGroupAll } from "../configuration-management/groups/services";
import { I_Group } from "../configuration-management/groups/types";
import { usePermissions } from "@/hooks/permissions";
import { KEYS_PERMISSIONS } from "@/constants/keys-permissions";
import AXButton from "@/reusables/ax-button/ax-button";
import Icon from "@/assets/icons";
import AXPageLoader from "@/reusables/ax-page-loader/ax-page-loader";

export default function UserManagement() {
  const [groupAllData, setGroupAllData] = useState<I_Group[]>([])
  const [isPageLoading, setIsPageLoading] = useState(true)

  const { hasPermission } = usePermissions();

  const permitCreate = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.CREATE);
  const permitDelete = hasPermission(KEYS_PERMISSIONS.CONTENT_MANAGEMENT.DELETE);

  const { data: userAllData = [], isLoading, isError } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.USER_MANAGEMENT.USER.ALL],
    queryFn: async () => (await getUserAll()) ?? [],
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1
  });

  useEffect(() => {
    async function fetchGroups() {
      try {
        const resGroupsData = await getGroupAll()
        setGroupAllData(Array.isArray(resGroupsData) ? resGroupsData : [])
      } catch {
        setGroupAllData([])
      } finally {
        setIsPageLoading(false)
      }
    }
    fetchGroups()
  }, [])

  const tabsData: TabItem[] = useMemo(() => {
    if (!groupAllData.length) return [];

    return groupAllData.map((item: I_Group) => {
      const filteredUserData = userAllData.filter(
        (user: I_userDetails) => user.group?.title === item.title
      );

      return {
        id: item.id,
        label: item.title,
        content: (
          <div className="ax-flex ax-flex-col ax-gap-3">
            <div className="ax-flex ax-flex-wrap ax-items-center ax-justify-between ax-gap-2">
              <h3 className="ax-text-lg ax-font-semibold ax-text-primary ax-m-0">{item.title}</h3>
              {permitCreate && (
                <AXButton propsLabel="Add" propsStartIcon={<Icon name="plus" size={20} />} propsSize="sm" propsClassName="ax-bg-primary ax-text-light ax-rounded-md ax-ps-1" />
              )}
            </div>
            {isError && (
              <div className="ax-p-3 ax-rounded-lg ax-bg-danger-light ax-text-danger ax-text-sm ax-font-medium" role="alert">
                Unable to load Users. Please refresh and try again.
              </div>
            )}
            {filteredUserData.length > 0 ? (
              filteredUserData.map((user: I_userDetails) => (
                <AXCard
                  key={user.id}
                  propsSize="sm"
                  propsClassName="ax-shadow-sm ax-border ax-border-gray-200 ax-rounded-lg"
                  propsBodyClassName="ax-p-3 sm:ax-py-2 sm:ax-px-3 md:ax-px-4"
                  propsBody={
                    <div className="ax-flex ax-flex-col sm:ax-flex-row sm:ax-items-center ax-justify-between ax-gap-3 lg:ax-gap-4">
                      <div className="ax-flex ax-flex-col sm:ax-grid sm:ax-grid-cols-2 lg:ax-flex lg:ax-flex-row lg:ax-items-center ax-flex-1 ax-min-w-0 ax-gap-2 sm:ax-gap-3 lg:ax-gap-4">
                        <div className="ax-flex ax-items-center ax-gap-2 lg:ax-flex-1 ax-min-w-0">
                          <div className="ax-flex ax-flex-col ax-min-w-0">
                            <span className="ax-text-sm ax-font-semibold ax-text-primary">Name</span>
                            <span className="ax-text-sm ax-text-gray-700 ax-line-clamp-1">{user.first_name} {user.last_name}</span>
                          </div>
                        </div>
                        <div className="ax-flex ax-flex-col ax-gap-1 lg:ax-flex-1 ax-min-w-100">
                          <span className="ax-text-sm ax-font-semibold ax-text-primary">Email</span>
                          <span className="ax-text-sm ax-text-gray-700 ax-line-clamp-1">{user.email}</span>
                        </div>
                        <div className="ax-flex ax-flex-col ax-gap-1 lg:ax-flex-1 ax-min-w-100">
                          <span className="ax-text-sm ax-font-semibold ax-text-primary">Mobile Number</span>
                          <span className="ax-text-sm ax-text-gray-700 ax-line-clamp-1">{user.mobile_number}</span>
                        </div>
                        {permitDelete && (
                          <AXButton propsLabel="Delete" propsLabelClassName="sm:ax-hidden xl:ax-inline" propsStartIcon={<Icon name="trash" size={12} />} propsSize="xs" propsClassName="ax-bg-danger-light ax-text-danger hover:ax-bg-danger ax-rounded-md ax-gap-1" />
                        )}
                      </div>
                    </div>
                  }
                />
              ))
            ) : (!isError && <AXNoResults />)}
          </div>
        ),
      };
    });
  }, [groupAllData, userAllData, isError, permitCreate]);

  return (
    <>
      {(isLoading || isPageLoading) ? <AXPageLoader /> :
        tabsData.length > 0 ? (
          <AXTabsVertical
            propsTabs={tabsData}
            propsSize="md"
            propsTabClassName='ax-py-3 ax-rounded-lg'
            propsTabsListClassName="ax-bg-surface ax-p-3 ax-rounded-xl ax-shadow-md"
            propsContentClassName="ax-bg-surface ax-ms-3 ax-p-3 ax-rounded-xl ax-shadow-md"
          />
        ) : <AXNoResults />}
    </>
  );
}
