import Button from "@/components/ui/Button";

interface NavbarFullscreenStaticProps {
  logo: string;
  navItems?: { name: string; href: string }[];
  ctaButton?: { text: string; href: string };
}

const NavbarFullscreenStatic = ({ logo, ctaButton }: NavbarFullscreenStaticProps) => {
  return (
    <nav data-section="navbar" className="absolute inset-0 z-1000 pointer-events-none">
      <div className="absolute z-10 top-5 left-1/2 -translate-x-1/2 flex items-center justify-between w-content-width pointer-events-auto">
        <a
          href="/"
          className="text-xl font-medium text-background"
        >
          {logo}
        </a>

        <div className="flex items-center gap-2 xl:gap-3 2xl:gap-4">
          {ctaButton && ctaButton.text && (
            <Button text={ctaButton.text} href={ctaButton.href} variant="primary" />
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavbarFullscreenStatic;