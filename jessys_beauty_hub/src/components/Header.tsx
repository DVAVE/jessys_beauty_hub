import { ShoppingCart, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            Jessy Beauty Corner
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="#home" className="text-sm font-medium transition-colors hover:text-primary">
            Home
          </a>
          <a href="#shop" className="text-sm font-medium transition-colors hover:text-primary">
            Shop All
          </a>
          <a href="#about" className="text-sm font-medium transition-colors hover:text-primary">
            About Us
          </a>
          <a href="#contact" className="text-sm font-medium transition-colors hover:text-primary">
            Contact
          </a>
          <Button variant="outline" size="sm">
            <ShoppingCart className="h-4 w-4" />
            <span className="ml-2">Cart</span>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background p-4">
          <nav className="flex flex-col gap-4">
            <a href="#home" className="text-sm font-medium transition-colors hover:text-primary">
              Home
            </a>
            <a href="#shop" className="text-sm font-medium transition-colors hover:text-primary">
              Shop All
            </a>
            <a href="#about" className="text-sm font-medium transition-colors hover:text-primary">
              About Us
            </a>
            <a href="#contact" className="text-sm font-medium transition-colors hover:text-primary">
              Contact
            </a>
            <Button variant="outline" size="sm">
              <ShoppingCart className="h-4 w-4" />
              <span className="ml-2">My Cart</span>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
