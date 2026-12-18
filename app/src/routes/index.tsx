import { createFileRoute, Link } from '@tanstack/react-router';

import { Button } from '@app-template/ui/components/button';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  // return <>{'Test'}</>;
  return (
    <Button
      render={() => <Link to="/" />}
      variant="secondary"
      nativeButton={false}
    >
      {'Home'}
    </Button>
  );
}
