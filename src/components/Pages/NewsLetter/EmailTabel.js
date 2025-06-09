// components/EmailTable.jsx
import React, { useEffect, useState } from 'react';

const EmailTable = () => {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEmails = async () => {
    try {
      const res = await fetch('http://localhost:4000/api/newsletter');
      const data = await res.json();
      console.log('Newsletter API data:', data);
      setEmails(data); // Must be an array from backend
    } catch (error) {
      console.error('Error fetching emails:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmails();
  }, []);

  return (
    <div className="overflow-x-auto w-full max-w-2xl mx-auto p-4">
      <h2 className="text-xl font-semibold mb-4">Subscribed Emails</h2>
      {loading ? (
        <p className="text-gray-600">Loading...</p>
      ) : emails.length === 0 ? (
        <p className="text-gray-500">No emails subscribed yet.</p>
      ) : (
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left text-sm font-semibold text-gray-600 px-4 py-3">
                Email
              </th>
            </tr>
          </thead>
          <tbody>
            {emails.map((user, idx) => (
              <tr
                key={idx}
                className="border-t border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3 text-sm text-gray-800">{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default EmailTable;
