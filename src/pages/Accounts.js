import * as React from "react";

const NOT_ACTIVE = "not_active";

export function Accounts({ accounts = [] }) {
  const [availableNumbers] = React.useState([
    "(972) 968-9176",
    "(972) 798-7308",
    "(972) 798-7313",
    "(972) 819-9087",
    "(214) 306-5754",
  ]);
  const [numberSelections, setNumberSelections] = React.useState({});

  const getSelection = (id) =>
    numberSelections[id] !== undefined ? numberSelections[id] : NOT_ACTIVE;

  const setSelection = (id, value) => {
    setNumberSelections((prev) => ({ ...prev, [id]: value }));
  };

  const isActive = (id) => getSelection(id) !== NOT_ACTIVE;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="text-xs text-slate-500">
        Home / <span className="text-slate-700">Account</span> /{" "}
        <span className="font-semibold text-slate-800">Account Details</span>
      </div>

      <h1 className="mt-3 text-xl font-semibold text-slate-900">
        Account Details
      </h1>

      <div className="mt-6 grid gap-6">
        <section className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
          <div className="bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
            Accounts
          </div>
          <div className="max-h-[420px] overflow-y-auto px-4 py-4">
            {(!accounts || accounts.length === 0) ? (
              <p className="text-xs text-slate-500">
                No accounts have been added yet. Create a login in the
                Manage Login page to see it here.
              </p>
            ) : (
              <table className="min-w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50">
                  <tr>
                    <th className="px-3 py-2 font-semibold text-slate-700">
                      Device
                    </th>
                    <th className="px-3 py-2 font-semibold text-slate-700">
                      Number
                    </th>
                    <th className="px-3 py-2 font-semibold text-slate-700">
                      Number Status
                    </th>
                    <th className="px-3 py-2 font-semibold text-slate-700">
                      Device Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {accounts.map((account, index) => (
                    <tr
                      key={account.id}
                      className={
                        index % 2 === 0 ? "bg-white" : "bg-slate-50/80"
                      }
                    >
                      <td className="px-3 py-2 align-top text-[11px] text-slate-800">
                        <div className="font-semibold text-sky-700">
                          {account.username || "Device"}
                        </div>
                      </td>
                      <td className="px-3 py-2 align-top text-[11px] text-slate-800">
                        <select
                          value={getSelection(account.id)}
                          onChange={(e) =>
                            setSelection(account.id, e.target.value)
                          }
                          className="w-full max-w-[10rem] rounded border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-800 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                        >
                          <option value={NOT_ACTIVE}>Not Active</option>
                          {availableNumbers.map((num) => (
                            <option key={num} value={num}>
                              {num}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-3 py-2 align-top text-[11px] text-slate-800">
                        {isActive(account.id) ? (
                          <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-700">
                            Active
                          </span>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="px-3 py-2 align-top text-[11px] text-slate-800">
                        {isActive(account.id) ? (
                          <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-700">
                            Active
                          </span>
                        ) : (
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-500">
                            Not Active
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

