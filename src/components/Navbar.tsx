import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const navItems = [
  { title: "Home", href: "#home" },
  { title: "About", href: "#about" },
  { title: "Services", href: "#services" },
  { title: "Products", href: "#products" },
  { title: "Partners", href: "#partners" },
  { title: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Add scroll event listener
  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    });
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled ? "bg-white/90 backdrop-blur-sm shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <a href="#home" className="flex items-center gap-2">
            {/* Logo placeholder - replace with actual logo */}
            <div className="font-bold text-2xl bg-gradient-to-r from-blue-800 to-emerald-600 bg-clip-text text-transparent">
              Chemi Net
            </div>
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 items-center">
          {navItems.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.title}
            </a>
          ))}
          <Button variant="default" className="bg-blue-800 hover:bg-blue-700">
            Contact Us
          </Button>
        </nav>

        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="outline" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <nav className="flex flex-col gap-4 mt-8 items-center">
              {navItems.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  className="block px-2 py-1 text-lg font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {item.title}
                </a>
              ))}
              <Button
                variant="default"
                className="bg-blue-800 hover:bg-blue-700 mt-4"
              >
                Contact Us
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
