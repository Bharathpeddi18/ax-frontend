import { USER_ROLES } from "@/../global-config";
import { ROUTER_PATHS } from "@/constants/routes";

export type UserRole = (typeof USER_ROLES)[number];

export interface MenuItem {
  label: string;
  icon: string;
  path: string;
  roles: UserRole[];
  activePath?: string[];
}

export const menusConfig: MenuItem[] = [
  // {
  //   label: 'Home',
  //   icon: 'house',
  //   path: ROUTER_PATHS.DASHBOARD_STUDENT,
  //   activePath: [ROUTER_PATHS.DASHBOARD_STUDENT],
  //   roles: ['student'],
  // },
  {
    label: 'Dashboard',
    icon: 'grid',
    path: ROUTER_PATHS.DASHBOARD_STUDENT,
    activePath: [ROUTER_PATHS.DASHBOARD_STUDENT],
    roles: ['owner'],
  },
  {
    label: 'Create Student',
    icon: 'person-plus',
    path: ROUTER_PATHS.CREATE_STUDENT,
    activePath: [ROUTER_PATHS.CREATE_STUDENT],
    roles: ['owner'],
  },
  {
    label: 'Students',
    icon: 'people',
    path: ROUTER_PATHS.LIST_STUDENT,
    activePath: [ROUTER_PATHS.LIST_STUDENT, ROUTER_PATHS.DETAILS_STUDENT],
    roles: ['owner'],
  },
  {
    label: 'Learn',
    icon: 'book',
    path: '/learn',
    activePath: ['/learn'],
    roles: ['owner'],
  },


  // Shared
  {
    label: 'Announcements',
    icon: 'megaphone',
    path: ROUTER_PATHS.ANNOUNCEMENTS,
    activePath: [ROUTER_PATHS.ANNOUNCEMENTS],
    roles: ['owner', 'student'],
  },
  {
    label: 'Calendar',
    icon: 'calendar-event',
    path: ROUTER_PATHS.CALENDAR,
    activePath: [ROUTER_PATHS.CALENDAR],
    roles: ['owner', 'student'],
  },
  {
    label: 'Knowledge Articles',
    icon: 'book',
    path: ROUTER_PATHS.KNOWLEDGE_ARTICLES,
    activePath: [ROUTER_PATHS.KNOWLEDGE_ARTICLES],
    roles: ['owner', 'student'],
  },
  {
    label: 'Policy Memos & Guidelines',
    icon: 'folder2',
    path: ROUTER_PATHS.POLICY_GUIDELINES,
    activePath: [ROUTER_PATHS.POLICY_GUIDELINES],
    roles: ['owner', 'student'],
  },
  {
    label: 'Point of Contacts',
    icon: 'people',
    path: ROUTER_PATHS.POINT_OF_CONTACTS,
    activePath: [ROUTER_PATHS.POINT_OF_CONTACTS],
    roles: ['owner', 'student'],
  },
  {
    label: 'Quick Links',
    icon: 'link-45deg',
    path: ROUTER_PATHS.QUICK_LINKS,
    activePath: [ROUTER_PATHS.QUICK_LINKS],
    roles: ['owner', 'student'],
  },

  // Owner only
  {
    label: 'Settings',
    icon: 'gear',
    path: ROUTER_PATHS.SETTINGS,
    activePath: [ROUTER_PATHS.SETTINGS],
    roles: ['owner'],
  },
];