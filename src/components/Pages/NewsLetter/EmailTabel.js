import React, { useEffect, useState } from 'react';

const EmailTable = () => {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEmails = async () => {
    try {
      const res = await fetch('https://api.366daysfruit.com/api/newsletter');
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      
      const data = await res.json();

      if (!Array.isArray(data)) {
        throw new Error('Response is not an array');
      }

      setEmails(data);
    } catch (error) {
      console.error('❌ Error fetching emails:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmails();
  }, []);

  return (
    <div className="overflow-x-auto w-full max-w-2xl mx-auto p-4">
      <h2 className="text-xl font-semibold mb-4 text-center text-green-700">Subscribed Emails</h2>

      {loading ? (
        <p className="text-gray-600 text-center">Loading...</p>
      ) : emails.length === 0 ? (
        <p className="text-gray-500 text-center">No emails subscribed yet.</p>
      ) : (
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden border">
          <thead className="bg-green-100">
            <tr>
              <th className="text-left text-sm font-semibold text-green-700 px-4 py-3">#</th>
              <th className="text-left text-sm font-semibold text-green-700 px-4 py-3">Email</th>
              <th className="text-left text-sm font-semibold text-green-700 px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {emails.map((user, idx) => (
              <tr
                key={user._id || idx}
                className="border-t border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3 text-sm text-gray-700">{idx + 1}</td>
                <td className="px-4 py-3 text-sm text-gray-800">{user.email}</td>
                <td className="px-4 py-3 text-sm text-gray-500">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default EmailTable;
