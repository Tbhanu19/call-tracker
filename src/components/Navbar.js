import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Phone, Smartphone, Settings2, User, Apple, LogOut } from "lucide-react";

export function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Placeholder logout behavior – update when auth is added
    navigate("/manage-login");
  };

  return (
    <aside className="hidden md:flex md:flex-col md:w-64 bg-slate-900 text-slate-100">
      <div className="flex h-screen flex-col">
        {/* Top: logo and nav */}
        <div className="flex-1 px-4 py-6">
          <div className="mb-8 flex items-center gap-2">
            <div
              className="h-9 w-24 rounded-md bg-slate-100"
              aria-label="Brand"
            />
          </div>

          <nav className="space-y-6 text-sm">
            <div>
              <div className="px-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Phone Numbers
              </div>
              <div className="mt-2 space-y-1">
                <button
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-slate-100 hover:bg-slate-800"
                  onClick={() => navigate("/numbers")}
                >
                  <Phone className="h-4 w-4 text-slate-300" />
                  <span>Numbers</span>
                </button>
                <button
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-slate-100 hover:bg-slate-800"
                  onClick={() => navigate("/buy-numbers")}
                >
                  <Phone className="h-4 w-4 text-slate-300" />
                  <span>Buy Numbers</span>
                </button>
              </div>
            </div>

            <div>
              <div className="px-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Mobile App
              </div>
              <div className="mt-2 space-y-1">
                <button className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-slate-100 hover:bg-slate-800">
                  <Smartphone className="h-4 w-4 text-emerald-400" />
                  <span>Download Android App</span>
                </button>
                <button className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-slate-100 hover:bg-slate-800">
                  <Apple className="h-4 w-4 text-slate-100" />
                  <span>Download iOS App</span>
                </button>
              </div>
            </div>

            <div>
              <div className="px-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Call Features
              </div>
              <div className="mt-2 space-y-1">
                <button
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-slate-100 hover:bg-slate-800"
                  onClick={() => navigate("/call-forwarding")}
                >
                  <Settings2 className="h-4 w-4 text-slate-300" />
                  <span>Call Forwarding</span>
                </button>
                <button
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-slate-100 hover:bg-slate-800"
                  onClick={() => navigate("/call-logs")}
                >
                  <Settings2 className="h-4 w-4 text-slate-300" />
                  <span>Call Logs</span>
                </button>
              </div>
            </div>

            <div>
              <div className="px-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Account
              </div>
              <div className="mt-2 space-y-1">
                <button
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-slate-100 hover:bg-slate-800"
                  onClick={() => navigate("/accounts")}
                >
                  <User className="h-4 w-4 text-slate-300" />
                  <span>Account Details</span>
                </button>
                <button
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-slate-100 hover:bg-slate-800"
                  onClick={() => navigate("/manage-login")}
                >
                  <User className="h-4 w-4 text-slate-300" />
                  <span>Manage Login</span>
                </button>
              </div>
            </div>
          </nav>
        </div>

        {/* Bottom: logout */}
        <div className="border-t border-slate-800 px-4 py-4">
          <button
            className="flex w-full items-center justify-center gap-2 rounded-md border border-red-500 px-3 py-2 text-sm font-medium text-red-100 hover:bg-red-600 hover:border-red-600"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}


