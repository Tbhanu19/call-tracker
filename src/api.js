const API_BASE_URL = "http://127.0.0.1:8000";

export { API_BASE_URL };

export async function fetchCallLogs() {
  const res = await fetch(`${API_BASE_URL}/call-logs/`, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to load call logs: ${res.status}`);
  }

  return res.json();
}

export async function fetchNumbers(status = "active") {
  const query = status ? `?status=${encodeURIComponent(status)}` : "";

  const res = await fetch(`${API_BASE_URL}/my-numbers${query}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to load numbers: ${res.status}`);
  }

  return res.json();
}

