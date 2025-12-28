import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, 
  BookOpen, GraduationCap 
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Academics", href: "/academics" },
    { label: "Admissions", href: "/admissions" },
    { label: "Online Learning", href: "/online-learning" },
    { label: "Student Life", href: "/student-life" },
    { label: "Resources", href: "/resources" },
    { label: "Team", href: "/team" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div className="flex flex-col min-h-screen font-sans text-foreground bg-background">
      {/* Top Bar - Contact Info */}
      <div className="bg-primary text-primary-foreground py-2 text-sm hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex space-x-6">
            <span className="flex items-center gap-2"><Phone size={14} /> +234 123 456 7890</span>
            <span className="flex items-center gap-2"><Mail size={14} /> info@teamworkbiblecollege.edu.ng</span>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-secondary transition-colors"><Facebook size={16} /></a>
            <a href="#" className="hover:text-secondary transition-colors"><Twitter size={16} /></a>
            <a href="#" className="hover:text-secondary transition-colors"><Linkedin size={16} /></a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center space-x-2 group">
              <div className="bg-primary text-white p-2 rounded-md group-hover:bg-primary/90 transition-colors">
                <BookOpen size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg leading-tight text-primary">Teamwork</span>
                <span className="text-xs tracking-wider uppercase text-muted-foreground font-medium">Bible College</span>
              </div>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === item.href ? "text-primary font-bold" : "text-muted-foreground"
                }`}>
                  {item.label}
                </a>
              </Link>
            ))}
            <Link href="/admissions">
              <Button size="sm" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold">
                Apply Now
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="xl:hidden p-2 text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="xl:hidden border-t bg-background py-4 px-4 shadow-lg animate-in slide-in-from-top-5">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <a 
                    className={`text-base font-medium py-2 px-3 rounded-md hover:bg-muted ${
                      location === item.href ? "bg-primary/10 text-primary" : "text-foreground"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </Link>
              ))}
              <Link href="/admissions">
                <Button className="w-full mt-4 bg-secondary text-secondary-foreground">
                  Apply Now
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground pt-16 pb-8">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <BookOpen size={24} className="text-secondary" />
              <span className="font-serif font-bold text-xl">Teamwork Bible College</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Equipping men and women for effective ministry through academic excellence and spiritual formation.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-4 text-secondary">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/about"><a className="hover:text-white hover:underline">About Us</a></Link></li>
              <li><Link href="/academics"><a className="hover:text-white hover:underline">Academic Programs</a></Link></li>
              <li><Link href="/admissions"><a className="hover:text-white hover:underline">Admissions</a></Link></li>
              <li><Link href="/online-learning"><a className="hover:text-white hover:underline">Online Learning</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-4 text-secondary">Resources</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/resources"><a className="hover:text-white hover:underline">Student Handbook</a></Link></li>
              <li><Link href="/resources"><a className="hover:text-white hover:underline">Academic Calendar</a></Link></li>
              <li><Link href="/team"><a className="hover:text-white hover:underline">Staff Directory</a></Link></li>
              <li><Link href="/contact"><a className="hover:text-white hover:underline">Contact Support</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-4 text-secondary">Contact Us</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 text-secondary shrink-0" />
                <span>No 12, Theological Avenue,<br/>Aba, Abia State, Nigeria</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-secondary shrink-0" />
                <span>+234 123 456 7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-secondary shrink-0" />
                <span>info@teamworkbiblecollege.edu.ng</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="container mx-auto px-4 border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Teamwork Bible College. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
