
import SettingsAnnouncements from "@/components/announcements/settings-announcements";
import SettingsCalendar from "@/components/calendar/settings-calendar";
import SettingsKnowledgeArticles from "@/components/knowledge-articles/settings-knowledge-articles";
import SettingsPointOfContacts from "@/components/point-of-contacts/settings-point-of-contacts";
import SettingsQuestionAndAnswers from "@/components/question-and-answers/settings-question-and-answers";
import SettingsQuickLinks from "@/components/quick-links/settings-quick-links";
import AXNoResults from "@/reusables/ax-no-results/ax-no-results";
import AXTabsVertical from "@/reusables/ax-tabs-vertical/ax-tabs-vertical";

export default function ContentManagement() {
  const contentTabs = [
    { id: 'announcements', label: 'Announcements', content: <SettingsAnnouncements /> },
    { id: 'knowledge-articles', label: 'Knowledge Articles', content: <SettingsKnowledgeArticles /> },
    { id: 'quick-links', label: 'Quick Links', content: <SettingsQuickLinks /> },
    { id: 'point-of-contacts', label: 'Point of Contacts', content: <SettingsPointOfContacts /> },
    { id: 'question-and-answers', label: 'Question and Answers', content: <SettingsQuestionAndAnswers /> },
    { id: 'policy-memos-guidelines', label: 'Policy Memos Guidelines', content: <AXNoResults /> },
    { id: 'calendar', label: 'Calendar', content: <SettingsCalendar /> },
  ];

  return (
    <AXTabsVertical
      propsTabs={contentTabs}
      propsSize="md"
      propsTabClassName='ax-py-3 ax-rounded-lg'
      propsTabsListClassName="ax-p-3 ax-bg-white ax-rounded-xl ax-shadow-md"
      propsContentClassName="ax-ms-3 ax-p-4 ax-bg-white ax-rounded-xl ax-shadow-md"
    />
  );
}
