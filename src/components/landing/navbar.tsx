import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { IconMenu, IconWorld } from "@tabler/icons-react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

const links = [
  { label: "My Profile", href: "/" },
  { label: "Explore Campaigns", href: "/" },
  { label: "Our Initiatives", href: "/" },
  { label: "Monthly Donation", href: "/" },
  { label: "Download 80G Certificate", href: "/" },
  { label: "Blogs", href: "/" },
  { label: "Become a Volunteer", href: "/" },
  { label: "Careers", href: "/" },
  { label: "CSR", href: "/" },
  { label: "Gallery", href: "/" },
  { label: "Raise A Concern", href: "/" },
  { label: "Our Team", href: "/" },
  { label: "Contact Us", href: "/" },
  { label: "FAQs", href: "/" },
];

const languages = [
  { label: "English", value: "en" },
  { label: "Hindi", value: "hi" },
  { label: "Telugu", value: "te" },
  { label: "Tamil", value: "tm" },
];

export function Navbar() {
  return (
    <header className="border-b fixed w-full border-none z-60">
      <div className="w-[90vw] max-w-[1440px] mx-auto flex items-center justify-between px-6 py-2 bg-background/50 backdrop-blur-xl border border-border rounded-lg">
        <Sheet>
          <SheetTrigger asChild className="mr-4">
            <Button variant="outline" size="icon">
              <IconMenu className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 z-70 px-10">
            <SheetHeader className="mt-2">
              <SheetTitle className="text-lg">Menu</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <Separator className="my-2" />
              <Button variant="ghost" className="justify-start">
                Log in
              </Button>
              <Button className="justify-start">Donate</Button>
            </nav>
          </SheetContent>
        </Sheet>
        <a href="/" className="flex items-center gap-2 font-medium text-sm">
          <img src="/assets/svg/charan-vandan.svg" alt="Charan Vandan logo" className="w-14" />
          <span className="font-heading text-2xl">Charan Vandan</span>
        </a>
        <div className="text-center hidden lg:block mx-auto">
          <b className="font-heading">Phalguna, Shukla-Dashami</b>
          <br />
          <small>Monday, 25 May</small>
        </div>
        <div className="flex items-center max-md:ml-auto gap-2">
          <Button variant="ghost" size="sm" className="max-md:hidden">
            Log in
          </Button>
          <Button>Donate</Button>
          <Popover>
            <PopoverTrigger>
              <IconWorld />
            </PopoverTrigger>
            <PopoverContent>
              <nav className="flex flex-col gap-1">
                {languages.map((language) => (
                  <a
                    key={language.value}
                    href={language.value}
                    className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors"
                  >
                    {language.label}
                  </a>
                ))}
              </nav>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  );
}
