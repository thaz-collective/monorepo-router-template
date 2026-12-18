import { createFileRoute } from '@tanstack/react-router';

import { RouterLinkButton } from '@app-template/ui/components/router-link-button';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  // return <>{'Test'}</>;
  return (
    <RouterLinkButton
      to="/"
      variant="secondary"
    >
      {'Home'}
    </RouterLinkButton>
  );
}
