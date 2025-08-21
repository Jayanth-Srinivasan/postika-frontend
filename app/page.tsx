"use client";

import { useState } from "react";

interface ApiResponse {
  status: number;
  statusText: string;
  data: unknown;
  headers: Record<string, string>;
}


export default function Home() {
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedEndpoint, setSelectedEndpoint] = useState<string>("");

  const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

  const apiCall = async (
    method: string,
    endpoint: string,
    data: Record<string, unknown> | null = null,
    headers: Record<string, string> = {}
  ): Promise<void> => {
    setLoading(true);
    setSelectedEndpoint(`${method} ${endpoint}`);

    try {
      const config: RequestInit = {
        method,
        headers: {
          "Content-Type": "application/json",
          ...headers,
        },
      };

      if (data) {
        config.body = JSON.stringify(data);
      }

      const res = await fetch(`${API_BASE}${endpoint}`, config);

      let responseData: unknown;
      try {
        responseData = await res.json();
      } catch {
        responseData = { message: "No content" };
      }

      setResponse({
        status: res.status,
        statusText: res.statusText,
        data: responseData,
        headers: Object.fromEntries(res.headers.entries()),
      });
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      setResponse({
        status: 0,
        statusText: "Network Error",
        data: { error: errorMessage },
        headers: {},
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: number): string => {
    if (status >= 200 && status < 300) return "text-green-600 bg-green-50";
    if (status >= 300 && status < 400) return "text-blue-600 bg-blue-50";
    if (status >= 400 && status < 500) return "text-orange-600 bg-orange-50";
    if (status >= 500) return "text-red-600 bg-red-50";
    return "text-gray-600 bg-gray-50";
  };

  return (
    <div className="mx-auto min-h-screen">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Postika Task - REST API Response Codes Demo
        </h1>
        <p className="text-gray-600 mb-8">
          - Nandhana C
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">
              API Endpoints
            </h2>
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-green-600 mb-3">
                ✅ Success Responses (2xx)
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => apiCall("GET", "/api/users")}
                  className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded border"
                >
                  <span className="font-mono text-sm">GET /api/users</span>
                  <span className="block text-xs text-gray-600">
                    200 OK - Get all users
                  </span>
                </button>

                <button
                  onClick={() => apiCall("GET", "/api/users/1")}
                  className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded border"
                >
                  <span className="font-mono text-sm">GET /api/users/1</span>
                  <span className="block text-xs text-gray-600">
                    200 OK - Get single user
                  </span>
                </button>

                <button
                  onClick={() =>
                    apiCall("POST", "/api/users", {
                      name: "New User",
                      email: "newuser@email.com",
                      city: "Chennai",
                    })
                  }
                  className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded border"
                >
                  <span className="font-mono text-sm">POST /api/users</span>
                  <span className="block text-xs text-gray-600">
                    201 Created - Create new user
                  </span>
                </button>

                <button
                  onClick={() =>
                    apiCall("DELETE", "/api/users/2", null, {
                      Authorization: "Bearer valid-token",
                    })
                  }
                  className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded border"
                >
                  <span className="font-mono text-sm">DELETE /api/users/2</span>
                  <span className="block text-xs text-gray-600">
                    204 No Content - Delete user
                  </span>
                </button>
              </div>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-orange-600 mb-3">
                ⚠️ Client Errors (4xx)
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() =>
                    apiCall("POST", "/api/users", { name: "No Email" })
                  }
                  className="w-full text-left p-3 bg-orange-50 hover:bg-orange-100 rounded border"
                >
                  <span className="font-mono text-sm">
                    POST /api/users (invalid)
                  </span>
                  <span className="block text-xs text-gray-600">
                    400 Bad Request - Missing email
                  </span>
                </button>

                <button
                  onClick={() => apiCall("DELETE", "/api/users/1")}
                  className="w-full text-left p-3 bg-orange-50 hover:bg-orange-100 rounded border"
                >
                  <span className="font-mono text-sm">
                    DELETE /api/users/1 (no token)
                  </span>
                  <span className="block text-xs text-gray-600">
                    401 Unauthorized - No token
                  </span>
                </button>

                <button
                  onClick={() =>
                    apiCall("DELETE", "/api/users/1", null, {
                      Authorization: "Bearer invalid-token",
                    })
                  }
                  className="w-full text-left p-3 bg-orange-50 hover:bg-orange-100 rounded border"
                >
                  <span className="font-mono text-sm">
                    DELETE /api/users/1 (invalid token)
                  </span>
                  <span className="block text-xs text-gray-600">
                    401 Unauthorized - Invalid token
                  </span>
                </button>

                <button
                  onClick={() => apiCall("GET", "/api/users/999")}
                  className="w-full text-left p-3 bg-orange-50 hover:bg-orange-100 rounded border"
                >
                  <span className="font-mono text-sm">GET /api/users/999</span>
                  <span className="block text-xs text-gray-600">
                    404 Not Found - User doesnt exist
                  </span>
                </button>

                <button
                  onClick={() => apiCall("POST", "/api/read-only")}
                  className="w-full text-left p-3 bg-orange-50 hover:bg-orange-100 rounded border"
                >
                  <span className="font-mono text-sm">POST /api/read-only</span>
                  <span className="block text-xs text-gray-600">
                    405 Method Not Allowed
                  </span>
                </button>

                <button
                  onClick={() =>
                    apiCall("POST", "/api/users", {
                      name: "Duplicate User",
                      email: "rahul@email.com",
                    })
                  }
                  className="w-full text-left p-3 bg-orange-50 hover:bg-orange-100 rounded border"
                >
                  <span className="font-mono text-sm">
                    POST /api/users (duplicate)
                  </span>
                  <span className="block text-xs text-gray-600">
                    409 Conflict - Email exists
                  </span>
                </button>

                <button
                  onClick={() =>
                    apiCall("POST", "/api/users/validate", {
                      email: "invalid-email",
                      age: 200,
                    })
                  }
                  className="w-full text-left p-3 bg-orange-50 hover:bg-orange-100 rounded border"
                >
                  <span className="font-mono text-sm">
                    POST /api/users/validate
                  </span>
                  <span className="block text-xs text-gray-600">
                    422 Unprocessable Entity
                  </span>
                </button>

                <button
                  onClick={() => apiCall("GET", "/api/limited-resource")}
                  className="w-full text-left p-3 bg-orange-50 hover:bg-orange-100 rounded border"
                >
                  <span className="font-mono text-sm">
                    GET /api/limited-resource
                  </span>
                  <span className="block text-xs text-gray-600">
                    429 Too Many Requests (after 10 calls)
                  </span>
                </button>
              </div>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-red-600 mb-3">
                🚨 Server Errors (5xx)
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => apiCall("GET", "/api/server-error")}
                  className="w-full text-left p-3 bg-red-50 hover:bg-red-100 rounded border"
                >
                  <span className="font-mono text-sm">
                    GET /api/server-error
                  </span>
                  <span className="block text-xs text-gray-600">
                    500 Internal Server Error
                  </span>
                </button>

                <button
                  onClick={async () => {
                    await apiCall("POST", "/api/maintenance", { enable: true });
                    await apiCall("GET", "/api/users");
                  }}
                  className="w-full text-left p-3 bg-red-50 hover:bg-red-100 rounded border"
                >
                  <span className="font-mono text-sm">
                    Enable Maintenance Mode
                  </span>
                  <span className="block text-xs text-gray-600">
                    503 Service Unavailable
                  </span>
                </button>
              </div>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-blue-600 mb-3">
                🛠️ Utility Controls
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() =>
                    apiCall("POST", "/api/maintenance", { enable: false })
                  }
                  className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded border"
                >
                  <span className="font-mono text-sm">Disable Maintenance</span>
                  <span className="block text-xs text-gray-600">
                    Reset server to normal
                  </span>
                </button>

                <button
                  onClick={() => setResponse(null)}
                  className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded border"
                >
                  <span className="font-mono text-sm">Clear Response</span>
                  <span className="block text-xs text-gray-600">
                    Reset the response panel
                  </span>
                </button>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">
              API Response
            </h2>

            {loading && (
              <div className="border rounded-lg p-6 bg-blue-50">
                <div className="flex items-center space-x-3">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                  <span className="text-blue-600">Loading...</span>
                </div>
                <p className="text-sm text-blue-600 mt-2">
                  Calling: {selectedEndpoint}
                </p>
              </div>
            )}

            {response && (
              <div className="border rounded-lg overflow-hidden">
                <div className={`p-4 ${getStatusColor(response.status)}`}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">
                      {response.status} {response.statusText}
                    </h3>
                    <span className="text-sm opacity-75">
                      {selectedEndpoint}
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-gray-50">
                  <h4 className="font-semibold text-gray-700 mb-2">
                    Response Body:
                  </h4>
                  <pre className="bg-white p-3 rounded border overflow-x-auto text-sm">
                    {JSON.stringify(response.data, null, 2)}
                  </pre>
                </div>
                <div className="p-4 bg-gray-100">
                  <h4 className="font-semibold text-gray-700 mb-2">
                    Response Headers:
                  </h4>
                  <div className="bg-white p-3 rounded border">
                    {Object.entries(response.headers).map(([key, value]) => (
                      <div key={key} className="text-sm">
                        <span className="font-mono text-blue-600">{key}:</span>{" "}
                        <span className="text-gray-700">{String(value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {!response && !loading && (
              <div className="border rounded-lg p-8 text-center bg-gray-50">
                <p className="text-gray-500">
                  Click any API endpoint above to see the response
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="mt-8 border-t pt-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            HTTP Status Code Reference
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-green-50 rounded">
              <h3 className="font-semibold text-green-600 mb-2">2xx Success</h3>
              <ul className="text-sm space-y-1">
                <li>
                  <span className="font-mono">200</span> OK
                </li>
                <li>
                  <span className="font-mono">201</span> Created
                </li>
                <li>
                  <span className="font-mono">204</span> No Content
                </li>
              </ul>
            </div>
            <div className="p-4 bg-blue-50 rounded">
              <h3 className="font-semibold text-blue-600 mb-2">
                3xx Redirection
              </h3>
              <ul className="text-sm space-y-1">
                <li>
                  <span className="font-mono">301</span> Moved Permanently
                </li>
                <li>
                  <span className="font-mono">302</span> Found
                </li>
                <li>
                  <span className="font-mono">304</span> Not Modified
                </li>
              </ul>
            </div>
            <div className="p-4 bg-orange-50 rounded">
              <h3 className="font-semibold text-orange-600 mb-2">
                4xx Client Error
              </h3>
              <ul className="text-sm space-y-1">
                <li>
                  <span className="font-mono">400</span> Bad Request
                </li>
                <li>
                  <span className="font-mono">401</span> Unauthorized
                </li>
                <li>
                  <span className="font-mono">403</span> Forbidden
                </li>
                <li>
                  <span className="font-mono">404</span> Not Found
                </li>
                <li>
                  <span className="font-mono">409</span> Conflict
                </li>
                <li>
                  <span className="font-mono">422</span> Unprocessable Entity
                </li>
                <li>
                  <span className="font-mono">429</span> Too Many Requests
                </li>
              </ul>
            </div>
            <div className="p-4 bg-red-50 rounded">
              <h3 className="font-semibold text-red-600 mb-2">
                5xx Server Error
              </h3>
              <ul className="text-sm space-y-1">
                <li>
                  <span className="font-mono">500</span> Internal Server Error
                </li>
                <li>
                  <span className="font-mono">503</span> Service Unavailable
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
