import AXNoResults from "@/reusables/ax-no-results/ax-no-results";
import AXTabsVertical from "@/reusables/ax-tabs-vertical/ax-tabs-vertical";

export default function UserManagement() {
  const contentTabs = [
    { id: 'owner', label: 'Owner', content: <><AXNoResults /></> },
    { id: 'administrator', label: 'Administrator', content: <><AXNoResults /></> },
    { id: 'teacher', label: 'Teacher', content: <><AXNoResults /></> },
    { id: 'student', label: 'Student', content: <><AXNoResults /></> },
  ];

  return (
    <AXTabsVertical
      propsTabs={contentTabs}
      propsSize="md"
      propsTabClassName='ax-py-3 ax-rounded-lg'
      propsTabsListClassName="ax-bg-surface ax-p-3 ax-rounded-xl ax-shadow-md"
      propsContentClassName="ax-bg-surface ax-ms-3 ax-p-3 ax-rounded-xl ax-shadow-md"
    />
  );
}
