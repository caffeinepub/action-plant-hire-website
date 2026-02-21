import { Link, useRouterState } from '@tanstack/react-router';
import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact Us' },
  ];

  const isActive = (path: string) => currentPath === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img
              src="/assets/Action.png"
              alt="Action Plant Hire"
              className="h-12 w-auto transition-transform duration-300 group-hover:scale-110"
            />
            <div className="hidden sm:block">
              <div className="text-xl font-bold text-cat-yellow tracking-tight">Action Plant Hire</div>
              <div className="text-xs text-muted-foreground">Brisbane's Leading Equipment Hire</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-md text-sm font-semibold transition-all duration-300 ${
                  isActive(link.path)
                    ? 'bg-cat-yellow text-cat-black shadow-glow'
                    : 'text-foreground hover:bg-cat-yellow/10 hover:text-cat-yellow'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a href="tel:0408721114">
              <Button className="ml-4 bg-cat-yellow text-cat-black hover:bg-cat-orange shadow-glow font-bold">
                <Phone className="mr-2 h-4 w-4" />
                Call Now
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-foreground hover:bg-accent"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 animate-slide-down">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-md text-sm font-semibold transition-all duration-300 ${
                  isActive(link.path)
                    ? 'bg-cat-yellow text-cat-black shadow-glow'
                    : 'text-foreground hover:bg-cat-yellow/10 hover:text-cat-yellow'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a href="tel:0408721114" className="block">
              <Button className="w-full bg-cat-yellow text-cat-black hover:bg-cat-orange shadow-glow font-bold">
                <Phone className="mr-2 h-4 w-4" />
                Call Now
              </Button>
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
