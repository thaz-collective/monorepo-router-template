import { Button } from '@app-template/ui/components/button';
import { buttonVariants } from '@app-template/ui/components/button-variants';
import { LinkButton } from '@app-template/ui/components/link-button';
import { RouterLinkButton } from '@app-template/ui/components/router-link-button';

export function DefaultNotFound() {
  return (
    <div className="space-y-2 p-2">
      <p>{'The page you are looking for does not exist.'}</p>
      <p className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          onClick={() => {
            window.history.back();
          }}
        >
          {'Go back'}
        </Button>
        <LinkButton>{'Test'}</LinkButton>
        <RouterLinkButton
          to="/"
          variant="secondary"
        >
          {'Home'}
        </RouterLinkButton>
      </p>
    </div>
  );
}
