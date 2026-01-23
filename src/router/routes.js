const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      { path: '/dashboard', component: () => import('pages/DashboardPage.vue') },
       { path: '/tasks', component: () => import('pages/TaskPage.vue') },
        { path: '/assets', component: () => import('pages/AssetsPage.vue') },
        { path: '/calendar', component: () => import('pages/CalendarPage.vue') },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
