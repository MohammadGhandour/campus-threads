"use client";

import { cn } from "@/lib/utils";
import { Menu, Search, ShoppingBag, Sparkles, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/button";
import MobileNav from "./mobile-nav";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=hoodies", label: "Hoodies" },
  { href: "/shop?category=tees", label: "Tees" },
  { href: "/shop?category=caps", label: "Caps" },
  { href: "/customize", label: "Design Studio", icon: Sparkles },
]

export default function Header() {
  const pathname = usePathname();

  const user = false; // TODO: Replace with actual user state from auth context/store
  const openCart = () => { }; // TODO: Implement cart opening logic, e.g. open cart sidebar/drawer
  const itemCount = 0;
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header-content">
          <Link href="/" className="flex items-center gap-2 font-bold font-mono">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary">
              <span className="text-lg text-primary-foreground">CT</span>
            </div>
            <span className="hidden text-xl tracking-tight sm:inline-block">
              Campus Threads
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const { label, href, icon: Icon } = link;
              const isActive = pathname === href || (href !== "/" && pathname.startsWith(href.split("?")[0]));

              return (
                <Link key={href} href={href} className={cn(
                  "flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  isActive ? "bg-primary/5 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                )}>
                  {Icon && <Icon size={16} />}
                  {label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Search size={20} />
              <span className="sr-only">Search</span>
            </Button>

            {user ? (
              <></>
            ) : (
              <Button variant="ghost" size="icon" asChild className="hidden sm:flex">
                <Link href="/login">
                  <User size={20} />
                  <span className="sr-only">Sign In</span>
                </Link>
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={openCart}
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
              <span className="sr-only">Cart ({itemCount} items)</span>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileNavOpen(p => !p)}
            >
              <Menu size={20} />
              <span className="sr-only">Menu</span>
            </Button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileNavOpen} onOpenChange={setMobileNavOpen} />
    </>
  )
};