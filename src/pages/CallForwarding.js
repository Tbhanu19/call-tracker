import * as React from "react";

function formatUSPhone(value) {
  const digits = value.replace(/\D/g, "").slice(0, 10);
  const part1 = digits.slice(0, 3);
  const part2 = digits.slice(3, 6);
  const part3 = digits.slice(6, 10);

  if (digits.length <= 3) return part1;
  if (digits.length <= 6) return `(${part1}) ${part2}`;
  return `(${part1}) ${part2}-${part3}`;
}

function DeviceTable({ title, rows, onUpdateRow }) {
  return (
    <section className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
      <div className="bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
        {title}
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border-t border-slate-200 text-left text-xs sm:text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-2 font-semibold text-slate-700">
                Device
              </th>
              <th className="px-4 py-2 font-semibold text-slate-700">
                Number to forward calls to:
              </th>
              <th className="px-4 py-2 font-semibold text-slate-700">
                No. of rings
              </th>
              <th className="px-4 py-2 font-semibold text-slate-700">
                Call Forwarding Status
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.id}
                className={index % 2 === 0 ? "bg-white" : "bg-slate-50/60"}
              >
                <td className="px-4 py-3 align-top text-[11px] sm:text-xs text-slate-800">
                  <div className="font-medium text-slate-900">{row.name}</div>
                </td>
                <td className="px-4 py-3 align-top">
                  <input
                    type="text"
                    placeholder="Enter Phone Number Here"
                    inputMode="numeric"
                    value={row.forwardTo}
                    onChange={(e) =>
                      onUpdateRow(row.id, {
                        forwardTo: formatUSPhone(e.target.value),
                      })
                    }
                    className="w-full rounded border border-slate-300 px-2 py-1 text-xs shadow-inner focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                  <div className="mt-2 flex gap-3 text-xs">
                    <button
                      className="text-sky-700 underline hover:text-sky-800"
                      onClick={() =>
                        onUpdateRow(row.id, { savedForwardTo: row.forwardTo })
                      }
                    >
                      Submit
                    </button>
                    <button
                      className="text-sky-700 underline hover:text-sky-800"
                      onClick={() =>
                        onUpdateRow(row.id, {
                          forwardTo: "",
                          savedForwardTo: "",
                        })
                      }
                    >
                      Clear
                    </button>
                  </div>
                </td>
                <td className="px-4 py-3 align-top">
                  <select
                    value={row.rings}
                    onChange={(e) =>
                      onUpdateRow(row.id, { rings: Number(e.target.value) })
                    }
                    className="w-24 rounded border border-slate-300 px-2 py-1 text-xs shadow-inner focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  >
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "ring" : "rings"}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 align-top">
                  <button
                    className={`inline-flex items-center justify-between rounded-full border px-2 py-1 text-[11px] shadow-sm transition-colors ${
                      row.enabled
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-slate-300 bg-slate-100 text-slate-700"
                    }`}
                    onClick={() =>
                      onUpdateRow(row.id, { enabled: !row.enabled })
                    }
                  >
                    <span className="mr-2">{row.enabled ? "ON" : "OFF"}</span>
                    <span
                      className={`inline-flex h-4 w-8 items-center rounded-full transition-colors ${
                        row.enabled ? "bg-emerald-200" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
                          row.enabled ? "translate-x-3.5" : "translate-x-0.5"
                        }`}
                      />
                    </span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const defaultRowState = () => ({
  forwardTo: "",
  savedForwardTo: "",
  enabled: false,
  rings: 1,
});

export function CallForwarding({ accounts = [] }) {
  const [deviceRowState, setDeviceRowState] = React.useState({});
  const [mobileRowState, setMobileRowState] = React.useState({});

  const getRowState = (id, stateMap) =>
    stateMap[id] || defaultRowState();

  const deviceState = React.useMemo(
    () =>
      (accounts || []).map((acc) => ({
        id: acc.id,
        name: acc.username || acc.email || "User",
        ...getRowState(acc.id, deviceRowState),
      })),
    [accounts, deviceRowState]
  );

  const mobileState = React.useMemo(
    () =>
      (accounts || []).map((acc) => ({
        id: acc.id,
        name: acc.username || acc.email || "User",
        ...getRowState(acc.id, mobileRowState),
      })),
    [accounts, mobileRowState]
  );

  const handleUpdateDeviceRow = (id, updates) => {
    setDeviceRowState((prev) => ({
      ...prev,
      [id]: { ...getRowState(id, prev), ...updates },
    }));
  };

  const handleUpdateMobileRow = (id, updates) => {
    setMobileRowState((prev) => ({
      ...prev,
      [id]: { ...getRowState(id, prev), ...updates },
    }));
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="text-xs text-slate-500">
        Home / <span className="text-slate-700">Call Features</span> /{" "}
        <span className="font-semibold text-slate-800">Call Forwarding</span>
      </div>

      <h1 className="mt-3 text-xl font-semibold text-slate-900">
        Call Forwarding
      </h1>

      <div className="mt-6 space-y-6">
        {deviceState.length === 0 ? (
          <section className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
            <div className="bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
              Call Forwarding
            </div>
            <div className="px-4 py-8 text-center text-sm text-slate-500">
              No users yet. Create a user in Manage Login to configure call
              forwarding here.
            </div>
          </section>
        ) : (
          <>
            <DeviceTable
              title="Devices"
              rows={deviceState}
              onUpdateRow={handleUpdateDeviceRow}
            />
            <DeviceTable
              title="APP Mobile Devices"
              rows={mobileState}
              onUpdateRow={handleUpdateMobileRow}
            />
          </>
        )}
      </div>
    </main>
  );
}

