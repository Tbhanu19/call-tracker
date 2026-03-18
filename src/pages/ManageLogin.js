import * as React from "react";

export function ManageLogin({ entries, setEntries }) {
  const [form, setForm] = React.useState({
    email: "",
    username: "",
    password: "",
  });
  const [error, setError] = React.useState("");
  const [passwordModal, setPasswordModal] = React.useState({
    open: false,
    entryId: null,
    newPassword: "",
    confirmPassword: "",
    error: "",
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = form.email.trim();
    const trimmedUsername = form.username.trim();
    const trimmedPassword = form.password.trim();

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail) {
      setError("Email address is required.");
      return;
    }
    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid email address (e.g. user@example.com).");
      return;
    }
    if (!trimmedUsername) {
      setError("Username is required.");
      return;
    }
    if (!trimmedPassword) {
      setError("Password is required.");
      return;
    }
    if (!passwordRegex.test(trimmedPassword)) {
      setError(
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character."
      );
      return;
    }
    setEntries((prev) => [
      ...prev,
      {
        id: Date.now(),
        email: trimmedEmail,
        username: trimmedUsername,
        password: trimmedPassword,
      },
    ]);
    setForm({ email: "", username: "", password: "" });
    setError("");
  };

  const handleDelete = (id) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const openPasswordModal = (entryId) => {
    setPasswordModal({
      open: true,
      entryId,
      newPassword: "",
      confirmPassword: "",
      error: "",
    });
  };

  const closePasswordModal = () => {
    setPasswordModal((prev) => ({
      ...prev,
      open: false,
      entryId: null,
      newPassword: "",
      confirmPassword: "",
      error: "",
    }));
  };

  const handlePasswordFieldChange = (field, value) => {
    setPasswordModal((prev) => ({
      ...prev,
      [field]: value,
      error: "",
    }));
  };

  const handlePasswordSave = () => {
    const pwd = passwordModal.newPassword.trim();
    const confirm = passwordModal.confirmPassword.trim();

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/;

    if (!pwd || !confirm) {
      setPasswordModal((prev) => ({
        ...prev,
        error: "Both password fields are required.",
      }));
      return;
    }
    if (!passwordRegex.test(pwd)) {
      setPasswordModal((prev) => ({
        ...prev,
        error:
          "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.",
      }));
      return;
    }
    if (pwd !== confirm) {
      setPasswordModal((prev) => ({
        ...prev,
        error: "Passwords do not match.",
      }));
      return;
    }

    setEntries((prev) =>
      prev.map((entry) =>
        entry.id === passwordModal.entryId ? { ...entry, password: pwd } : entry
      )
    );
    closePasswordModal();
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="text-xs text-slate-500">
        Home / <span className="text-slate-700">Account</span> /{" "}
        <span className="font-semibold text-slate-800">Manage Login</span>
      </div>

      <h1 className="mt-3 text-xl font-semibold text-slate-900">
        Manage Login
      </h1>

      <div className="mt-6 grid gap-6 md:grid-cols-[2fr,1fr]">
        {/* Edit Email and Password panel */}
        <section className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
          <div className="bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
            Edit Email and Password
          </div>
          <div className="max-h-[420px] overflow-y-auto px-4 py-4">
            {entries.length === 0 ? (
              <p className="text-xs text-slate-500">
                No logins have been added yet. Use the form on the right to add
                a new email.
              </p>
            ) : (
              <table className="min-w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50">
                  <tr>
                    <th className="px-3 py-2 font-semibold text-slate-700">
                      Email Address
                    </th>
                    <th className="px-3 py-2 font-semibold text-slate-700">
                      Username
                    </th>
                    <th className="px-3 py-2 font-semibold text-slate-700">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry, index) => (
                    <tr
                      key={entry.id}
                      className={
                        index % 2 === 0 ? "bg-white" : "bg-slate-50/80"
                      }
                    >
                      <td className="px-3 py-2 align-top text-[11px] text-slate-800">
                        <div className="font-semibold text-sky-700">
                          {entry.email}
                        </div>
                      </td>
                      <td className="px-3 py-2 align-top text-[11px] text-slate-800">
                        {entry.username}
                      </td>
                      <td className="px-3 py-2 align-top text-[11px] text-slate-800">
                        <div className="flex flex-wrap gap-2">
                          <button
                            className="text-sky-700 underline hover:text-sky-800"
                            onClick={() => openPasswordModal(entry.id)}
                          >
                            Edit Password
                          </button>
                          <button
                            className="text-red-600 underline hover:text-red-700"
                            onClick={() => handleDelete(entry.id)}
                          >
                            Delete Email
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* Add New Email panel */}
        <section className="h-fit rounded-md border border-slate-200 bg-white shadow-sm">
          <div className="bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
            Add New Email
          </div>
          <div className="space-y-3 px-4 py-4">
            {error && (
              <div className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-[11px] text-red-700">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="block text-[11px] font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  autoComplete="off"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  placeholder="Type Email Here"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-semibold text-slate-700">
                  Username
                </label>
                <input
                  type="text"
                  autoComplete="off"
                  value={form.username}
                  onChange={(e) => handleChange("username", e.target.value)}
                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  placeholder="Type Username Here"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-semibold text-slate-700">
                  Password
                </label>
                <input
                  type="password"
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  placeholder="Type Password Here"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded bg-sky-600 py-1.5 text-xs font-semibold text-white shadow hover:bg-sky-700"
              >
                Submit
              </button>
            </form>
          </div>
        </section>
      </div>
      {/* Change Password modal */}
      {passwordModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-sm rounded-md border border-slate-200 bg-white p-4 shadow-lg">
            <h2 className="text-sm font-semibold text-slate-900">
              Change Password
            </h2>
            <p className="mt-1 text-[11px] text-slate-500">
              Enter a new password (maximum 8 characters).
            </p>
            {passwordModal.error && (
              <div className="mt-2 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-[11px] text-red-700">
                {passwordModal.error}
              </div>
            )}
            <div className="mt-3 space-y-3">
              <div className="space-y-1">
                <label className="block text-[11px] font-semibold text-slate-700">
                  New Password
                </label>
                <input
                  type="password"
                  maxLength={8}
                  value={passwordModal.newPassword}
                  onChange={(e) =>
                    handlePasswordFieldChange("newPassword", e.target.value)
                  }
                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  placeholder="Enter new password"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-semibold text-slate-700">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  maxLength={8}
                  value={passwordModal.confirmPassword}
                  onChange={(e) =>
                    handlePasswordFieldChange(
                      "confirmPassword",
                      e.target.value
                    )
                  }
                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  placeholder="Re-enter new password"
                />
              </div>

              <div className="mt-2 flex justify-end gap-2">
                <button
                  type="button"
                  className="rounded border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  onClick={closePasswordModal}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="rounded bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-700"
                  onClick={handlePasswordSave}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

