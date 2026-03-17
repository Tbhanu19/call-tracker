import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Phone, Smartphone, Settings2, User, Apple } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "./ui/dropdown-menu";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet";

export function Navbar() {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo placeholder */}
        <div className="flex items-center">
          <div
            className="h-8 w-24 rounded-md bg-slate-100"
            aria-label="Brand placeholder"
          />
        </div>

        {/* Center navigation - desktop */}
        <div className="hidden items-center gap-6 md:flex">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 transition-colors hover:text-slate-900">
                <Phone className="h-4 w-4 text-slate-500" />
                <span>Phone Numbers</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-56">
              <DropdownMenuItem
                className="flex items-center gap-2"
                onClick={() => navigate("/numbers")}
              >
                <Phone className="h-4 w-4 text-slate-500" />
                <span>Numbers</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 transition-colors hover:text-slate-900">
                <Smartphone className="h-4 w-4 text-slate-500" />
                <span>Mobile App</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-56">
              <DropdownMenuItem className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-emerald-600" />
                <span>Download Android App</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-2">
                <Apple className="h-4 w-4 text-slate-900" />
                <span>Download iOS App</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 transition-colors hover:text-slate-900">
                <Settings2 className="h-4 w-4 text-slate-500" />
                <span>Call Features</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-56">
              <DropdownMenuItem
                className="flex items-center gap-2"
                onClick={() => navigate("/call-forwarding")}
              >
                <Settings2 className="h-4 w-4 text-slate-500" />
                <span>Call Forwarding</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex items-center gap-2"
                onClick={() => navigate("/call-logs")}
              >
                <Settings2 className="h-4 w-4 text-slate-500" />
                <span>Call Logs</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="inline-flex items-center text-sm font-medium text-slate-700 transition-colors hover:text-slate-900">
                <span>Account</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-56">
              <DropdownMenuItem
                className="flex items-center gap-2"
                onClick={() => navigate("/accounts")}
              >
                <User className="h-4 w-4 text-slate-500" />
                <span>Account Details</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex items-center gap-2"
                onClick={() => navigate("/manage-login")}
              >
                <User className="h-4 w-4 text-slate-500" />
                <span>Manage Login</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        
        <div className="flex items-center gap-2">

         
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="inline-flex items-center justify-center md:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64 sm:w-80">
              <SheetHeader className="mb-4">
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-3">
                <button
                  className="flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
                  onClick={() => navigate("/numbers")}
                >
                  <Phone className="h-4 w-4 text-slate-500" />
                  <span>Numbers</span>
                </button>

                <div className="flex flex-col gap-1 rounded-md bg-slate-50 p-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <Smartphone className="h-3 w-3" />
                    <span>Mobile App</span>
                  </div>
                  <button className="mt-1 flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-slate-700 transition-colors hover:bg-slate-100">
                    <Smartphone className="h-4 w-4 text-emerald-600" />
                    <span>Download Android App</span>
                  </button>
                  <button className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-slate-700 transition-colors hover:bg-slate-100">
                    <Apple className="h-4 w-4 text-slate-900" />
                    <span>Download iOS App</span>
                  </button>
                </div>

                <button
                  className="flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
                  onClick={() => navigate("/call-forwarding")}
                >
                  <Settings2 className="h-4 w-4 text-slate-500" />
                  <span>Call Forwarding</span>
                </button>
                <button
                  className="flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
                  onClick={() => navigate("/call-logs")}
                >
                  <Settings2 className="h-4 w-4 text-slate-500" />
                  <span>Call Logs</span>
                </button>

                <button
                  className="flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
                  onClick={() => navigate("/manage-login")}
                >
                  <User className="h-4 w-4 text-slate-500" />
                  <span>Manage Login</span>
                </button>
                <button
                  className="flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
                  onClick={() => navigate("/accounts")}
                >
                  <User className="h-4 w-4 text-slate-500" />
                  <span>Account Details</span>
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

