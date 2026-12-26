import AXNoResults from "@/reusables/ax-no-results/ax-no-results";
import AXTabsVertical from "@/reusables/ax-tabs-vertical/ax-tabs-vertical";
import SettingsPermissions from "./permissions/settings-permissions";
import SettingsGroups from "./groups/settings-groups";

export default function ConfigurationManagement() {
  const tabsData = [
    { id: 'group', label: 'Groups', content: <><SettingsGroups /></> },
    { id: 'permissions', label: 'Permissions', content: <><SettingsPermissions /></> },
  ];

  return (
    <AXTabsVertical
      propsTabs={tabsData}
      propsSize="md"
      propsTabClassName='ax-py-3 ax-rounded-lg'
      propsTabsListClassName="ax-bg-surface ax-p-3 ax-rounded-xl ax-shadow-md"
      propsContentClassName="ax-bg-surface ax-ms-3 ax-p-3 ax-rounded-xl ax-shadow-md"
    />
  );
}
