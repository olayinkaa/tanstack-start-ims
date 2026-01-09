import { LucideIconsMap } from '@/lib/icon';

export type MenuList = {
  title: string;
  path: string;
  iconKey?: keyof typeof LucideIconsMap;
  subMenu?: boolean;
  subMenuItems?: Array<MenuList>;
  isActive?: boolean;
};

export type TNavItem = {
  main: Array<MenuList>;
  secondary: Array<MenuList>;
};

export const NavItems = {
  dashboard: [
    {
      title: 'Dashboard',
      path: '/dashboard',
      iconKey: 'dashboard',
    },
  ],
  main: [
    {
      title: 'Product',
      path: '/product',
      iconKey: 'box',
    },
    {
      title: 'Invoice',
      path: '/invoice',
      iconKey: 'boxes',
    },
    {
      title: 'User',
      path: '/user',
      iconKey: 'user',
    },
  ],
  setting: [
    {
      title: 'Settings',
      path: '/settings/profile',
      iconKey: 'setting',
    },
  ],
};
