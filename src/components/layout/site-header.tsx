import { CartLink } from "./cart-link";
import { DesktopNav } from "./desktop-nav";
import { MobileMenu } from "./mobile-menu";
import { SearchDialog } from "./search-dialog";
import { Wordmark } from "./wordmark";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/92 backdrop-blur-md supports-[backdrop-filter]:bg-ivory/80">
      <div className="container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4 lg:h-[4.5rem]">
        <div className="flex items-center">
          <MobileMenu />
          <DesktopNav />
        </div>
        <Wordmark />
        <div className="flex items-center justify-end gap-1 sm:gap-2">
          <SearchDialog />
          <CartLink />
        </div>
      </div>
    </header>
  );
}
