import type { ReactNode } from 'react';

import { TanStackDevtools } from '@tanstack/react-devtools';
import { formDevtoolsPlugin } from '@tanstack/react-form-devtools';
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools';
import { HeadContent, Link, Outlet, createRootRouteWithContext, useMatchRoute } from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';

import type { TanStackRouterContext } from '#src/configs/tanstack-router';
import * as m from '#src/paraglide/messages';

import appCss from '#src/global.css?url';
// import theme1Css from '#src/styles/theme-1.css?url';
// import theme2Css from '#src/styles/theme-2.css?url';

// type Customer = 'CUSTOMER1' | 'CUSTOMER2' | 'CUSTOMER3';

// const customer = 'CUSTOMER2' as Customer;

// ---------------------------------------------------------------------------
// Nav
// ---------------------------------------------------------------------------

const NAV_LINKS = [
  { to: '/home', label: 'Home' },
  { to: '/colors', label: 'Colors' },
  { to: '/buttons', label: 'Buttons' },
  { to: '/text-fields', label: 'Text Fields' },
  { to: '/number-field', label: 'Number Field' },
  { to: '/cards', label: 'Cards' },
  { to: '/surfaces', label: 'Surfaces' },
  { to: '/about', label: 'About' },
] as const;

function NavLink({ to, children }: { to: string; children: ReactNode }) {
  const matchRoute = useMatchRoute();

  const isActive = Boolean(matchRoute({ to }));

  if (isActive) {
    return (
      <Link
        to={to}
        className={'block rounded bg-muted px-2.5 py-1.5 text-sm font-medium text-foreground'}
      >
        {children}
      </Link>
    );
  }

  return (
    <Link
      to={to}
      className={
        'block rounded px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground'
      }
    >
      {children}
    </Link>
  );
}

export const Route = createRootRouteWithContext<TanStackRouterContext>()({
  head: () => {
    const headUtil = {
      meta: [
        { charSet: 'utf8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { title: 'Design System' },
      ],
      links: [
        { rel: 'stylesheet', href: appCss },
        // { rel: 'stylesheet', href: theme1Css },
        // { rel: 'stylesheet', href: theme2Css },
      ],
    };

    // if (customer === 'CUSTOMER1') {
    //   headUtil.links.push({ rel: 'stylesheet', href: theme1Css });
    // } else if (customer === 'CUSTOMER2') {
    //   headUtil.links.push({ rel: 'stylesheet', href: theme2Css });
    // }

    return headUtil;
  },
  component: RootComponent,
});

const queryDevtools = () => <ReactQueryDevtoolsPanel />;
const routerDevtools = () => <TanStackRouterDevtoolsPanel />;

function RootComponent() {
  return (
    <>
      <HeadContent />
      <div>{'/__root'}</div>
      <div className="flex min-h-screen">
        <nav className="border-border flex w-44 shrink-0 flex-col gap-0.5 border-r p-3">
          <p className="px-2.5 pt-1 pb-2 text-[0.6rem] font-bold tracking-widest uppercase opacity-30">
            {'Design System'}
          </p>
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
      <Outlet />
      <div>
        {m.example_message({
          userName: 'asdf',
        })}
      </div>
      <div>
        {m.module_1example_message({
          userName: 'asdf',
        })}
      </div>
      <TanStackDevtools
        config={{
          panelLocation: 'bottom',
          position: 'bottom-right',
          theme: 'dark',
        }}
        // eventBusConfig={{
        //   debug: true,
        //   connectToServerBus: true,
        // }}
        plugins={[
          {
            name: 'TanStack Query',
            render: queryDevtools,
          },
          formDevtoolsPlugin(),
          {
            name: 'TanStack Router',
            render: routerDevtools,
          },
        ]}
      />
    </>
  );
}
