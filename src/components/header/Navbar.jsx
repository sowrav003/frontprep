"use client";

import {
  BookOpen,
  ClipboardList,
  Code,
  CodeXml,
  GraduationCap,
  Home,
  Menu,
  User,
  X,
} from "lucide-react";


import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ModeToggle } from "../theme/ThemeButton";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navlinks = [
    { name: "Dashboard", path: "/", icon: Home },
    { name: "Learn", path: "/learn", icon: BookOpen },
    { name: "Practice", path: "/practice", icon: Code },
    { name: "Quiz", path: "/quiz", icon: ClipboardList },
    { name: "Mock Interview", path: "/mock-interview", icon: User },
    { name: "Study Guide", path: "/study-guide", icon: GraduationCap },
  ];


  return (
    <>
      <nav className="w-full py-2 border-b border-border bg-background sticky top-0 z-50 backdrop-blur mx-auto">
        <div className=" flex items-center justify-between h-12 px-3">
          <div className="flex md:hidden items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-purple-600">
              <CodeXml className="h-5 w-5 text-white" />
            </div>

            <div>
              <h1 className="text-sm font-bold">
                Front<span className="text-orange-500">PREP</span>
              </h1>
              <p className="text-xs text-muted-foreground">Master Frontend</p>
            </div>
          </div>
          <div>
            <div className="hidden md:flex items-center gap-3">
              <p> </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ModeToggle />

            <Button
            variant="outline"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
            <User className="hidden md:block h-10 w-10 text-foreground border p-2 rounded-full" />
          </div>
        </div>
      </nav>


      {mobileMenuOpen && (
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 top-16 bg-black/30 md:hidden z-40"
          >
          

          <div className="fixed top-16 border-t border-border left-0 right-0 bottom-0 md:hidden z-50 bg-background">
            <div className="flex flex-col p-4 space-y-2">
              {navlinks.map((link) => {
                const isActive =
                  link.path === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.path);

                const Icon = link.icon;

                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-base",
                      isActive
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "text-foreground hover:bg-accent"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
