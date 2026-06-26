import { createRootRoute, Outlet, Link } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'

export const Route = createRootRoute({
  component: () => (
    <>
      <nav style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #e5e7eb', display: 'flex', gap: '1rem' }}>
        <Link to="/" style={{ fontWeight: 600 }}>LIP Interface</Link>
        <Link to="/" activeOptions={{ exact: true }}>Aanvragen</Link>
        <Link to="/statussen">Statussen</Link>
      </nav>
      <main style={{ padding: '1.5rem' }}>
        <Outlet />
      </main>
      <TanStackRouterDevtools />
    </>
  ),
})
