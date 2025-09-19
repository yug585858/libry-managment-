import { useEffect, useState } from "react";
import { api } from "../src_export.js";


export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadUsers = () => {
    setLoading(true);
    api.get("/users")
      .then(res => setUsers(res.data))
      .catch(e => setError(e.response?.data?.message || "Failed to load users"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadUsers();
    // eslint-disable-next-line
  }, []);

  const toggleActive = async (id, active) => {
    try {
      await api.patch(`/users/${id}/active`, { active });
      loadUsers();
    } catch (e) {
      alert(e.response?.data?.message || "Failed to update user status");
    }
  };

  return (
    <div className="container py-8">
      <h2 className="text-2xl font-bold mb-6 text-primary">Registered Users</h2>
      {error && <div className="text-red-600 mb-4">{error}</div>}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-xl shadow">
          <thead>
            <tr className="bg-primary text-white">
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Role</th>
              <th className="py-3 px-4 text-left">Registered</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-4">{u.name}</td>
                <td className="py-2 px-4">{u.email}</td>
                <td className="py-2 px-4 capitalize">{u.role}</td>
                <td className="py-2 px-4">{new Date(u.createdAt).toLocaleString()}</td>
                <td className="py-2 px-4">
                  {u.active ? (
                    <span className="inline-block px-2 py-1 text-xs rounded bg-green-100 text-green-700">Active</span>
                  ) : (
                    <span className="inline-block px-2 py-1 text-xs rounded bg-red-100 text-red-700">Inactive</span>
                  )}
                </td>
                <td className="py-2 px-4">
                  {u.role !== "admin" && (
                    u.active ? (
                      <button
                        className="px-3 py-1 rounded bg-red-500 text-white text-xs hover:bg-red-600 transition"
                        onClick={() => toggleActive(u._id, false)}
                        disabled={loading}
                      >
                        Inactivate
                      </button>
                    ) : (
                      <button
                        className="px-3 py-1 rounded bg-green-500 text-white text-xs hover:bg-green-600 transition"
                        onClick={() => toggleActive(u._id, true)}
                        disabled={loading}
                      >
                        Activate
                      </button>
                    )
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
