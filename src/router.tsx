import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'
import { RootLayout } from '@/components/layout/RootLayout'
import { RouteErrorBoundary } from '@/components/ui/RouteErrorBoundary'
import { RouteFallback } from '@/components/ui/RouteFallback'
import { getProjectBySlug, getProjects } from '@/services/projectsService'
import { getSiteSettings } from '@/services/siteService'

const WorkPage = lazy(() => import('@/pages/WorkPage'))
const WorkPortfolioPage = lazy(() => import('@/pages/WorkPortfolioPage'))
const AboutPortfolioPage = lazy(() => import('@/pages/AboutPortfolioPage'))
const ServicePortfolioPage = lazy(() => import('@/pages/ServicePortfolioPage'))
const ContactPortfolioPage = lazy(() => import('@/pages/ContactPortfolioPage'))
const CaseStudyPage = lazy(() => import('@/pages/CaseStudyPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

// Isolated lazy admin bundle — never included in public route chunks
const AdminGuard = lazy(() => import('@/components/admin/AdminGuard'))
const AdminLoginPage = lazy(() => import('@/pages/admin/AdminLoginPage'))
const AdminOverviewPage = lazy(() => import('@/pages/admin/AdminOverviewPage'))
const AdminLeadsPage = lazy(() => import('@/pages/admin/AdminLeadsPage'))
const AdminProjectsPage = lazy(() => import('@/pages/admin/AdminProjectsPage'))
const AdminInsightsPage = lazy(() => import('@/pages/admin/AdminInsightsPage'))
const AdminPagesPage = lazy(() => import('@/pages/admin/AdminPagesPage'))
const AdminMediaPage = lazy(() => import('@/pages/admin/AdminMediaPage'))
const AdminSettingsPage = lazy(() => import('@/pages/admin/AdminSettingsPage'))

function withSuspense(node: React.ReactNode) {
  return <Suspense fallback={<RouteFallback />}>{node}</Suspense>
}

export const router = createBrowserRouter(
  [
    {
      id: 'root',
      path: '/',
      loader: () => getSiteSettings(),
      element: <RootLayout />,
      errorElement: <RouteErrorBoundary />,
      hydrateFallbackElement: <RouteFallback />,
      children: [
        {
          index: true,
          loader: () => getProjects(),
          shouldRevalidate: ({ currentUrl, nextUrl }) => currentUrl.pathname !== nextUrl.pathname,
          element: withSuspense(<WorkPage />),
        },
        {
          path: 'work',
          loader: () => getProjects(),
          shouldRevalidate: ({ currentUrl, nextUrl }) => currentUrl.pathname !== nextUrl.pathname,
          element: withSuspense(<WorkPortfolioPage />),
        },
        {
          path: 'work/:slug',
          loader: ({ params }) => getProjectBySlug(params.slug ?? ''),
          element: withSuspense(<CaseStudyPage />),
        },
        {
          path: 'about',
          element: withSuspense(<AboutPortfolioPage />),
        },
        {
          path: 'service',
          element: withSuspense(<ServicePortfolioPage />),
        },
        {
          path: 'services',
          element: <Navigate to="/service" replace />,
        },
        {
          path: 'contact',
          element: withSuspense(<ContactPortfolioPage />),
        },
        {
          path: '*',
          element: withSuspense(<NotFoundPage />),
        },
      ],
    },
    {
      path: '/admin/login',
      element: withSuspense(<AdminLoginPage />),
      errorElement: <RouteErrorBoundary homeTo="/admin/login" />,
    },
    {
      path: '/admin',
      element: withSuspense(<AdminGuard />),
      errorElement: <RouteErrorBoundary homeTo="/admin" />,
      children: [
        {
          index: true,
          element: withSuspense(<AdminOverviewPage />),
        },
        {
          path: 'leads',
          element: withSuspense(<AdminLeadsPage />),
        },
        {
          path: 'projects',
          element: withSuspense(<AdminProjectsPage />),
        },
        {
          path: 'insights',
          element: withSuspense(<AdminInsightsPage />),
        },
        {
          path: 'pages',
          element: withSuspense(<AdminPagesPage />),
        },
        {
          path: 'media',
          element: withSuspense(<AdminMediaPage />),
        },
        {
          path: 'settings',
          element: withSuspense(<AdminSettingsPage />),
        },
        {
          path: '*',
          element: <Navigate to="/admin" replace />,
        },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
)
