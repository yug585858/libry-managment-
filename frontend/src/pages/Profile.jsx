import React, { useEffect, useState } from "react";
import { api } from "../api.js";

export default function Profile({ user }) {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    api.get("/loans").then(({ data }) => {
      setLoans(data);
      setLoading(false);
    });
  }, [user]);

  if (!user) return <div className="container py-8">Loading...</div>;

  return (
    <div className="container py-8 max-w-xl mx-auto">
      <div className="bg-white rounded-2xl shadow p-8 border border-gray-100 mb-8">
        <h2 className="text-3xl font-bold mb-6 text-primary text-center">My Profile</h2>
        <div className="flex flex-col items-center mb-6">
          <div className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center text-4xl font-bold mb-2">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <div className="text-lg font-semibold">{user.name}</div>
          <div className="text-gray-500">{user.email}</div>
        </div>
        <div className="space-y-3">
          <div><span className="font-semibold">Role:</span> <span className="capitalize">{user.role}</span></div>
          <div><span className="font-semibold">Status:</span> {user.active ? <span className="text-green-600">Active</span> : <span className="text-red-600">Inactive</span>}</div>
          <div><span className="font-semibold">Registered:</span> {user.createdAt ? new Date(user.createdAt).toLocaleString() : "-"}</div>
          <div><span className="font-semibold">User ID:</span> {user.id || user._id}</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow p-8 border border-gray-100">
        <h3 className="text-2xl font-bold mb-4 text-primary text-center">Loan History</h3>
        {loading ? (
          <div>Loading loan history...</div>
        ) : loans.length === 0 ? (
          <div>No loans found.</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left py-2">Book</th>
                <th className="text-left py-2">Borrowed</th>
                <th className="text-left py-2">Due</th>
                <th className="text-left py-2">Returned</th>
                <th className="text-left py-2">Fine</th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan) => (
                <tr key={loan._id} className="border-t">
                  <td>{loan.book?.title || "-"}</td>
                  <td>{loan.createdAt ? new Date(loan.createdAt).toLocaleDateString() : "-"}</td>
                  <td>{loan.dueDate ? new Date(loan.dueDate).toLocaleDateString() : "-"}</td>
                  <td>{loan.returnedAt ? new Date(loan.returnedAt).toLocaleDateString() : <span className="text-red-600">Not returned</span>}</td>
                  <td>{loan.fine > 0 ? <span className="text-red-600">${loan.fine}</span> : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
