import * as React from "react";
import { fetchCallLogs, fetchNumbers } from "../api";

function formatDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function CallLogs() {
  const [selectedNumber, setSelectedNumber] = React.useState("");
  const [availableNumbers, setAvailableNumbers] = React.useState([]);
  const [logs, setLogs] = React.useState([]);
  const [error, setError] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    Promise.all([fetchCallLogs(), fetchNumbers("active")])
      .then(([logsData, numbersData]) => {
        if (!isMounted) return;

        const safeLogs = Array.isArray(logsData) ? logsData : [];
        setLogs(safeLogs);

        const activeNumbers = Array.isArray(numbersData)
          ? numbersData
              .filter((item) => item.is_active !== false)
              .map((item) => item.number || item.phone_number || item.msisdn)
              .filter((n) => typeof n === "string" && n.length > 0)
          : [];

        const uniqueNumbers = Array.from(new Set(activeNumbers));
        setAvailableNumbers(uniqueNumbers);

        if (uniqueNumbers.length > 0) {
          setSelectedNumber(uniqueNumbers[0]);
        }
      })
      .catch((err) => {
        if (!isMounted) return;
        console.error(err);
        setError("Unable to load call logs or numbers from server.");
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

  const logsForNumber = React.useMemo(
    () => logs.filter((log) => log.number === selectedNumber),
    [logs, selectedNumber]
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="text-xs text-slate-500">
        Home / <span className="text-slate-700">Call Features</span> /{" "}
        <span className="font-semibold text-slate-800">Call Logs</span>
      </div>

      <h1 className="mt-3 text-xl font-semibold text-slate-900">Call Logs</h1>

      {loading && (
        <p className="mt-2 text-xs text-slate-500">Loading call logs...</p>
      )}
      {error && (
        <p className="mt-2 text-xs text-red-600">
          {error}
        </p>
      )}

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <label className="text-xs font-medium text-slate-700">
          Select Number
        </label>
        <div className="relative w-full max-w-xs">
          <select
            value={selectedNumber}
            onChange={(e) => setSelectedNumber(e.target.value)}
            className="w-full appearance-none rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
          >
            {availableNumbers.length === 0 ? (
              <option value="">No numbers available</option>
            ) : (
              availableNumbers.map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))
            )}
          </select>
          <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-slate-500 text-xs">
            ▼
          </span>
        </div>
      </div>

      <section className="mt-6 overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
        <div className="bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
          Call Logs
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border-t border-slate-200 text-left text-xs sm:text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-2 font-semibold text-slate-700">
                  Phone No
                </th>
                <th className="px-4 py-2 font-semibold text-slate-700">
                  Date &amp; Time
                </th>
                <th className="px-4 py-2 font-semibold text-slate-700">
                  Duration
                </th>
                <th className="px-4 py-2 font-semibold text-slate-700">
                  Direction
                </th>
              </tr>
            </thead>
            <tbody>
              {logsForNumber.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-6 text-center text-[11px] text-slate-500"
                  >
                    No call logs found for this number.
                  </td>
                </tr>
              ) : (
                logsForNumber.map((log, index) => (
                  <tr
                    key={log.id}
                    className={
                      index % 2 === 0 ? "bg-white" : "bg-slate-50/60"
                    }
                  >
                    <td className="px-4 py-2 text-[11px] text-slate-800">
                      {log.number}
                    </td>
                    <td className="px-4 py-2 text-[11px] text-slate-800">
                      {formatDateTime(log.datetime)}
                    </td>
                    <td className="px-4 py-2 text-[11px] text-slate-800">
                      {log.duration}
                    </td>
                    <td className="px-4 py-2 text-[11px] text-slate-800">
                      {log.direction === "incoming" ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <span>⬇</span>
                          <span>Incoming</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-sky-700">
                          <span>⬆</span>
                          <span>Outgoing</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

