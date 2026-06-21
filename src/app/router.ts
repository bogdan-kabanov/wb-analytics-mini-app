import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/creator/dashboard',
  },
  {
    path: '/creator',
    component: () => import('@/pages/creator/CreatorLayout.vue'),
    children: [
      {
        path: '',
        redirect: '/creator/dashboard',
      },
      {
        path: 'dashboard',
        component: () => import('@/pages/creator/DashboardPage.vue'),
      },
      {
        path: 'sales',
        component: () => import('@/pages/creator/SalesPage.vue'),
      },
      {
        path: 'turnover',
        component: () => import('@/pages/creator/TurnoverPage.vue'),
      },
      {
        path: 'commission',
        component: () => import('@/pages/creator/CommissionPage.vue'),
      },
      {
        path: 'payments',
        component: () => import('@/pages/creator/PaymentsPage.vue'),
      },
    ],
  },
  {
    path: '/admin',
    component: () => import('@/pages/admin/AdminLayout.vue'),
    children: [
      {
        path: '',
        redirect: '/admin/overview',
      },
      {
        path: 'overview',
        component: () => import('@/pages/admin/OverviewPage.vue'),
      },
      {
        path: 'stocks',
        component: () => import('@/pages/admin/StocksPage.vue'),
      },
      {
        path: 'add-creator',
        component: () => import('@/pages/admin/AddCreatorPage.vue'),
      },
      {
        path: 'creator/:tgId',
        component: () => import('@/pages/admin/CreatorDetailPage.vue'),
      },
    ],
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
