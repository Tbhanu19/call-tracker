import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { CallForwarding } from "./pages/CallForwarding";
import { ManageLogin } from "./pages/ManageLogin";
import { Accounts } from "./pages/Accounts";
import { Numbers } from "./pages/Numbers";
import { CallLogs } from "./pages/CallLogs";
import { BuyNumbers } from "./pages/BuyNumbers";
import * as React from "react";

function Dashboard() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
      <p className="mt-2 text-sm text-slate-600">
        Your new SaaS-style navigation bar is now integrated.
      </p>
    </main>
  );
}

function App() {
  const [accounts, setAccounts] = React.useState([]);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/accounts" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route
            path="/numbers"
            element={<Numbers accounts={accounts} />}
          />
          <Route
            path="/call-forwarding"
            element={<CallForwarding accounts={accounts} />}
          />
          <Route path="/call-logs" element={<CallLogs />} />
          <Route path="/buy-numbers" element={<BuyNumbers />} />
          <Route
            path="/manage-login"
            element={
              <ManageLogin entries={accounts} setEntries={setAccounts} />
            }
          />
          <Route
            path="/accounts"
            element={<Accounts accounts={accounts} />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
