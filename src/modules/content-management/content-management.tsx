
import SettingsAnnouncements from "@/components/announcements/settings-announcements";
import SettingsCalendar from "@/components/calendar/settings-calendar";
import SettingsKnowledgeArticles from "@/components/knowledge-articles/settings-knowledge-articles";
import SettingsPointOfContacts from "@/components/point-of-contacts/settings-point-of-contacts";
import SettingsPolicyMemosGuidelines from "@/components/policy-memos-and-guidelines/settings-policy-memos-and-guidelines";
import SettingsQuestionAndAnswers from "@/components/question-and-answers/settings-question-and-answers";
import SettingsQuickLinks from "@/components/quick-links/settings-quick-links";
import AXTabsVertical from "@/reusables/ax-tabs-vertical/ax-tabs-vertical";

export default function ContentManagement() {
  const contentTabs = [
    { id: 'announcements', label: 'Announcements', content: <SettingsAnnouncements /> },
    { id: 'calendar', label: 'Calendar', content: <SettingsCalendar /> },
    { id: 'knowledge-articles', label: 'Knowledge Articles', content: <SettingsKnowledgeArticles /> },
    { id: 'point-of-contacts', label: 'Point of Contacts', content: <SettingsPointOfContacts /> },
    { id: 'policy-memos-guidelines', label: 'Policy Memos Guidelines', content: <SettingsPolicyMemosGuidelines /> },
    { id: 'question-and-answers', label: 'Question and Answers', content: <SettingsQuestionAndAnswers /> },
    { id: 'quick-links', label: 'Quick Links', content: <SettingsQuickLinks /> },
  ];

  return (
    <AXTabsVertical
      propsTabs={contentTabs}
      propsSize="md"
      propsTabClassName='ax-py-3 ax-rounded-lg'
      propsTabsListClassName="ax-bg-surface ax-p-3 ax-rounded-xl ax-shadow-md"
      propsContentClassName="ax-bg-surface ax-ms-3 ax-p-4 ax-rounded-xl ax-shadow-md"
    />
  );
}
