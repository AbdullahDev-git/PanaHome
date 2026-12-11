import type { Href } from 'expo-router';
import { ROUTES } from './constants';

export function getRoleHomeRoute(role?: string | null): Href {
  switch (role) {
    case 'seller':
      return ROUTES.SELLER.DASHBOARD;
    case 'admin':
      return ROUTES.ADMIN.DASHBOARD;
    default:
      return ROUTES.BUYER.HOME;
  }
}
