import React, { useEffect, useState } from 'react';
import axios from 'axios';

const RecentMembersTable = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://api.366daysfruit.com/api/members')
      .then(res => {
        setMembers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching members:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="p-4 text-gray-600">Loading recent members...</p>;

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-green-700 mb-4">Recent Registered Members</h2>
      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full divide-y divide-gray-200 border border-gray-200">
          <thead className="bg-green-100 text-green-800 text-sm uppercase font-semibold">
            <tr>
              <th className="px-6 py-3 text-left">First Name</th>
              <th className="px-6 py-3 text-left">Last Name</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Phone</th>
              <th className="px-6 py-3 text-left">Date</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100 text-sm text-gray-700">
            {members.map((member, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4">{member.firstName}</td>
                <td className="px-6 py-4">{member.lastName}</td>
                <td className="px-6 py-4">{member.email}</td>
                <td className="px-6 py-4">{member.phone}</td>
                <td className="px-6 py-4">
                  {new Date(member.createdAt).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                  })}
                </td>
              </tr>
            ))}
            {members.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-4 text-gray-500">
                  No members found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentMembersTable;
