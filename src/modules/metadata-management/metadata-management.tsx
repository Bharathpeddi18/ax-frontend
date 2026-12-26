import AXNoResults from "@/reusables/ax-no-results/ax-no-results";
import AXTabsVertical from "@/reusables/ax-tabs-vertical/ax-tabs-vertical";

export default function MetadataManagement() {
  const contentTabs = [
    { id: 'academic-year', label: 'Academic Year', content: <><AXNoResults /></> },
    { id: 'class', label: 'Class', content: <><AXNoResults /></> },
    { id: 'Section', label: 'Section', content: <><AXNoResults /></> },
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
