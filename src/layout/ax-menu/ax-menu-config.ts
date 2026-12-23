import { USER_ROLES } from "@/../global-config";
import { KEYS_ROUTER } from "@/constants/keys-routes";

export type UserRole = (typeof USER_ROLES)[number];

export interface MenuItem {
  label: string;
  icon: string;
  path: string;
  roles: UserRole[];
  activePath?: string[];
}

export const menusConfig: MenuItem[] = [
  {
    label: 'Dashboard',
    icon: 'grid',
    path: KEYS_ROUTER.DASHBOARD_STUDENT,
    activePath: [KEYS_ROUTER.DASHBOARD_STUDENT],
    roles: ['owner'],
  },
  {
    label: 'Create Student',
    icon: 'person-plus',
    path: KEYS_ROUTER.CREATE_STUDENT,
    activePath: [KEYS_ROUTER.CREATE_STUDENT],
    roles: ['owner'],
  },
  {
    label: 'Students',
    icon: 'people',
    path: KEYS_ROUTER.LIST_STUDENT,
    activePath: [KEYS_ROUTER.LIST_STUDENT, KEYS_ROUTER.DETAILS_STUDENT],
    roles: ['owner'],
  },
  {
    label: 'Announcements',
    icon: 'megaphone',
    path: KEYS_ROUTER.ANNOUNCEMENTS,
    activePath: [KEYS_ROUTER.ANNOUNCEMENTS],
    roles: ['owner', 'student'],
  },
  {
    label: 'Calendar',
    icon: 'calendar-event',
    path: KEYS_ROUTER.CALENDAR,
    activePath: [KEYS_ROUTER.CALENDAR],
    roles: ['owner', 'student'],
  },
  {
    label: 'Knowledge Articles',
    icon: 'book',
    path: KEYS_ROUTER.KNOWLEDGE_ARTICLES,
    activePath: [KEYS_ROUTER.KNOWLEDGE_ARTICLES],
    roles: ['owner', 'student'],
  },
  {
    label: 'Policy Memos & Guidelines',
    icon: 'folder2',
    path: KEYS_ROUTER.POLICY_MEMOS_AND_GUIDELINES,
    activePath: [KEYS_ROUTER.POLICY_MEMOS_AND_GUIDELINES],
    roles: ['owner', 'student'],
  },
  {
    label: 'Point of Contacts',
    icon: 'people',
    path: KEYS_ROUTER.POINT_OF_CONTACTS,
    activePath: [KEYS_ROUTER.POINT_OF_CONTACTS],
    roles: ['owner', 'student'],
  },
  {
    label: 'Question & Answers',
    icon: 'question-octagon',
    path: KEYS_ROUTER.QUESTION_AND_ANSWERS,
    activePath: [KEYS_ROUTER.QUESTION_AND_ANSWERS],
    roles: ['owner', 'student'],
  },
  {
    label: 'Quick Links',
    icon: 'link-45deg',
    path: KEYS_ROUTER.QUICK_LINKS,
    activePath: [KEYS_ROUTER.QUICK_LINKS],
    roles: ['owner', 'student'],
  },
  {
    label: 'Settings',
    icon: 'gear',
    path: KEYS_ROUTER.SETTINGS,
    activePath: [KEYS_ROUTER.SETTINGS],
    roles: ['owner'],
  },
];