import AXNoResults from '@/ax-reusable-components/ax-no-results/ax-no-results';
import { AXTabsVertical } from '../../../ax-reusable-components/ax-tabs-vertical/ax-tabs-vertical';

import Announcements from './announcements/announcements';
import KnowledgeArticles from './knowledge-articles/knowledge-articles';
import QuestionAndAnswers from './question-answers/question-and-answers';
import QuickLinks from './quick-links/quick-links';
import PointOfContacts from './point-of-contacts/point-of-contacts';
import Calendar from './calendar/calendar';

export default function ContentManagement() {
  const contentTabs = [
    { id: 'announcements', label: 'Announcements', content: <Announcements /> },
    { id: 'knowledge-articles', label: 'Knowledge Articles', content: <KnowledgeArticles /> },
    { id: 'quick-links', label: 'Quick Links', content: <QuickLinks /> },
    { id: 'point-of-contacts', label: 'Point of Contacts', content: <PointOfContacts /> },
    { id: 'question-and-answers', label: 'Question and Answers', content: <QuestionAndAnswers /> },
    { id: 'policy-memos-guidelines', label: 'Policy Memos Guidelines', content: <AXNoResults /> },
    { id: 'calendar', label: 'Calendar', content: <Calendar /> },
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
