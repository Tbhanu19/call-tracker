import * as React from "react";
import { fetchNumbers } from "../api";

const NOT_ACTIVE = "not_active";
const ADD_MONTHS_OPTIONS = [1, 3, 6, 9, 12];

function addMonthsToDate(date, months) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

function formatExpireDate(isoString) {
  if (!isoString) return null;
  const d = new Date(isoString);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
}

export function Numbers({ accounts = [] }) {
  const [availableNumbers, setAvailableNumbers] = React.useState([]);
  const [deviceSelections, setDeviceSelections] = React.useState({});
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    fetchNumbers()
      .then((data) => {
        if (!isMounted) return;

        const items = Array.isArray(data) ? data : [];
        const activeNumbers = items
          .filter((item) => item.is_active !== false)
          .map((item) => item.number || item.phone_number || item.msisdn)
          .filter((n) => typeof n === "string" && n.length > 0);

        const unique = Array.from(new Set(activeNumbers));
        setAvailableNumbers(unique);
      })
      .catch((err) => {
        if (!isMounted) return;
        console.error(err);
        setError("Unable to load numbers from server.");
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const getSelection = (id) =>
    deviceSelections[id]?.number !== undefined
      ? deviceSelections[id].number
      : NOT_ACTIVE;

  const getAddMonths = (id) =>
    deviceSelections[id]?.addMonths != null
      ? deviceSelections[id].addMonths
      : 1;

  const getExpireDate = (id) => deviceSelections[id]?.expireDate ?? null;

  const setSelection = (id, value) => {
    setDeviceSelections((prev) => {
      const current = prev[id] || {};
      const wasActive = current.number !== undefined && current.number !== NOT_ACTIVE;
      const nowActive = value !== NOT_ACTIVE;
      let expireDate = current.expireDate;
      const addMonths = current.addMonths != null ? current.addMonths : 1;
      if (nowActive && !wasActive) {
        expireDate = addMonthsToDate(new Date(), addMonths).toISOString();
      } else if (!nowActive) {
        expireDate = null;
      }
      return {
        ...prev,
        [id]: {
          ...current,
          number: value,
          addMonths: current.addMonths != null ? current.addMonths : 1,
          ...(expireDate && { expireDate }),
        },
      };
    });
  };

  const setAddMonths = (id, months) => {
    setDeviceSelections((prev) => {
      const current = prev[id] || {};
      const num = current.number;
      const isActive = num !== undefined && num !== NOT_ACTIVE;
      let expireDate = current.expireDate;
      if (isActive) {
        const base = current.expireDate ? new Date(current.expireDate) : new Date();
        expireDate = addMonthsToDate(base, months).toISOString();
      }
      return {
        ...prev,
        [id]: { ...current, addMonths: months, ...(expireDate && { expireDate }) },
      };
    });
  };

  const isActive = (id) => getSelection(id) !== NOT_ACTIVE;

  const handleReactivate = (id) => {
    if (availableNumbers.length > 0) {
      setSelection(id, availableNumbers[0]);
    }
  };

  const devices = accounts && accounts.length > 0
    ? accounts
    : [{ id: "placeholder", username: "No devices — add one in Manage Login", isPlaceholder: true }];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="text-xs text-slate-500">
        Home / <span className="text-slate-700">Phone Numbers</span> /{" "}
        <span className="font-semibold text-slate-800">Numbers</span>
      </div>

      <h1 className="mt-3 text-xl font-semibold text-slate-900">Numbers</h1>

      {loading && (
        <p className="mt-2 text-xs text-slate-500">Loading active numbers...</p>
      )}
      {error && (
        <p className="mt-2 text-xs text-red-600">
          {error}
        </p>
      )}

      <section className="mt-6 overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
        <div className="bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
           Devices
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border-t border-slate-200 text-left text-xs sm:text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-2 font-semibold text-slate-700">
                  Device
                </th>
                <th className="px-4 py-2 font-semibold text-slate-700">
                  Number
                </th>
                <th className="px-4 py-2 font-semibold text-slate-700">
                  Number Status
                </th>
                <th className="px-4 py-2 font-semibold text-slate-700">
                  Device Status
                </th>
              </tr>
            </thead>
            <tbody>
              {devices.map((device, index) => {
                const active = isActive(device.id);
                const selected = getSelection(device.id);
                return (
                  <tr
                    key={device.id}
                    className={
                      index % 2 === 0 ? "bg-white" : "bg-slate-50/60"
                    }
                  >
                    <td className="px-4 py-3 align-top text-slate-800">
                      <button
                        type="button"
                        className="text-left font-medium text-sky-700 underline hover:text-sky-800"
                      >
                        {device.username}
                      </button>
                      {!device.isPlaceholder && (
                        <div className="mt-0.5 text-[11px] text-slate-500">
                          {device.device_name}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 align-top">
                      <select
                          value={selected}
                          onChange={(e) =>
                            setSelection(device.id, e.target.value)
                          }
                          className={`w-full max-w-[10rem] rounded border bg-white px-2 py-1.5 text-xs shadow-sm focus:outline-none focus:ring-1 ${
                            active
                              ? "border-slate-300 text-slate-800 focus:border-sky-500 focus:ring-sky-500"
                              : "border-slate-200 text-slate-500 focus:border-sky-500 focus:ring-sky-500"
                          }`}
                        >
                          <option value={NOT_ACTIVE}>Not Active</option>
                          {availableNumbers.length === 0 ? (
                            <option value="" disabled>
                              No active numbers available
                            </option>
                          ) : (
                            availableNumbers.map((num) => (
                              <option key={num} value={num}>
                                {num}
                              </option>
                            ))
                          )}
                        </select>
                    </td>
                    <td className="px-4 py-3 align-top text-slate-700">
                      {active ? "Renews with Device" : ""}
                    </td>
                    <td className="px-4 py-3 align-top text-slate-700">
                      {active ? (
                        <>
                          <span className="text-slate-700">ADD MONTHS</span>
                          <select
                            value={getAddMonths(device.id)}
                            onChange={(e) =>
                              setAddMonths(device.id, Number(e.target.value))
                            }
                            className="ml-2 rounded border border-slate-300 bg-white px-2 py-1 text-xs text-slate-800 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                          >
                            {ADD_MONTHS_OPTIONS.map((m) => (
                              <option key={m} value={m}>
                                {m} {m === 1 ? "month" : "months"}
                              </option>
                            ))}
                          </select>
                          {getExpireDate(device.id) && (
                            <span className="ml-2 text-slate-600">
                              Expires on {formatExpireDate(getExpireDate(device.id))}
                            </span>
                          )}
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleReactivate(device.id)}
                          className="rounded bg-sky-600 px-2 py-1 text-[11px] font-medium text-white hover:bg-sky-700"
                        >
                          Click to Reactivate Device
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
