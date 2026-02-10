"use client";

import Link from "next/link";
import { useAuth } from "@/providers/AuthProvider";
import { studentRoutes } from "@/routes/studentRoutes";
import { tutorRoutes } from "@/routes/tutorRoutes";
import { adminRoutes } from "@/routes/adminRoutes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
  } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, UserCircle } from "lucide-react";
import { Route, Routes } from "@/types";

const
 
getRoutesByRole = (role: 'STUDENT' | 'TUTOR' | 'ADMIN' | undefined | null) => {
    switch (role) {
        case 'STUDENT':
            return studentRoutes;
        case 'TUTOR':
            return tutorRoutes;
        case 'ADMIN':
            return adminRoutes;
        default:
            return [];
    }
}

export default function Navbar() {
  const { isAuthenticated, user, logout, isLoading } = useAuth();
  const roleBasedRoutes = getRoutesByRole(user?.role);

  const renderNavLinks = (routes: Routes, isMobile = false) => (
    routes.map((section: Route) => (
        section.items.map((item) => (
            <Link
                key={item.url}
                href={item.url}
                className={`text-sm font-medium transition-colors hover:text-primary ${isMobile ? 'block py-2' : ''}`}
            >
                {item.title}
            </Link>
        ))
    ))
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold">SkillBridge</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {/* Add public routes here if any, e.g., Tutors, About */}
            <Link href="/tutors">Tutors</Link>
            <Link href="/about">About</Link>
          </nav>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu className="h-5 w-5" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="left">
                    <Link href="/" className="mr-6 flex items-center space-x-2 mb-4">
                        <span className="font-bold">SkillBridge</span>
                    </Link>
                    <nav className="grid gap-4">
                       <Link href="/tutors" className="text-sm font-medium transition-colors hover:text-primary">Tutors</Link>
                       <Link href="/about" className="text-sm font-medium transition-colors hover:text-primary">About</Link>
                       <DropdownMenuSeparator />
                       {isAuthenticated && renderNavLinks(roleBasedRoutes, true)}
                    </nav>
                </SheetContent>
            </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            {isLoading ? (
                <div className="h-8 w-24 animate-pulse rounded-md bg-muted" />
            ) : isAuthenticated && user ? (
              <>
                <div className="hidden md:flex">
                    {/* Role-specific dashboard access can be a single link or a dropdown */}
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="secondary" size="icon" className="rounded-full">
                      <UserCircle className="h-5 w-5" />
                      <span className="sr-only">Toggle user menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>
                        Hi, {user.name || user.email}!
                        <p className="text-xs font-normal text-muted-foreground">{user.role}</p>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {roleBasedRoutes.map((section: Route) => (
                        section.items.map((item) => (
                            <DropdownMenuItem key={item.url} asChild>
                                <Link href={item.url}>{item.title}</Link>
                            </DropdownMenuItem>
                        ))
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="text-red-500">
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Button asChild variant="ghost">
                    <Link href="/login">Login</Link>
                </Button>
                <Button asChild>
                    <Link href="/register">Register</Link>
                </Button>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
