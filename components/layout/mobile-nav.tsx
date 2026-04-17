"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { Button } from "../ui/button";
import { Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MobileNavProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const navLinks = [
  { href: '/shop', label: 'Shop All' },
  { href: '/shop?category=hoodies', label: 'Hoodies' },
  { href: '/shop?category=tees', label: 'Tees' },
  { href: '/shop?category=caps', label: 'Caps' },
  { href: '/shop?category=accessories', label: 'Accessories' },
]

export default function MobileNav({ open, onOpenChange }: MobileNavProps) {
  const pathname = usePathname();

  const user = null; // TODO: Replace with actual user state from auth context/store
  const logout = () => { }; // TODO: Implement logout logic, e.g. API call to log out user and clear auth state

  const handleClose = () => onOpenChange(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-80 p-0">
        <SheetHeader className="border-b border-border p-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">CT</span>
              </div>
              Campus Threads
            </SheetTitle>
            <Button variant="ghost" size="icon" onClick={handleClose}>
              <X size={20} />
              <span className="sr-only">Close</span>
            </Button>
          </div>
        </SheetHeader>


        <div className="flex flex-col">
          <Button asChild className="m-4">
            <Link
              href="/customize"
              onClick={handleClose}
            >
              <Sparkles size={20} />
              Design Studio
            </Link>
          </Button>

          {/* Navigation Links */}
          <nav className="flex flex-col">
            {navLinks.map((link) => {
              const isActive = pathname === link.href ||
                (link.href !== '/' && pathname.startsWith(link.href.split('?')[0]))

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleClose}
                  className={`border-b border-border px-4 py-3 text-sm font-medium transition-colors ${isActive
                    ? 'bg-primary/5 text-primary'
                    : 'text-foreground hover:bg-secondary'
                    }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* User Section */}
          <div className="mt-auto border-t border-border p-4">
            {user ? (
              <></>
            ) : (
              <div className="flex flex-col gap-2">
                <Button asChild>
                  <Link href="/login" onClick={handleClose}>
                    Sign In
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/signup" onClick={handleClose}>
                    Create Account
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
};