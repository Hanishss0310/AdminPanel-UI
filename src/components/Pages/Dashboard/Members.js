import React, { useEffect, useState } from 'react';
import axios from 'axios';

const RecentMembersTable = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:4000/api/members')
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
    <div className="p-4 sm:p-6 bg-white rounded-2xl shadow-lg w-full">
      <h2 className="text-xl sm:text-2xl font-bold text-green-700 mb-4">
        Recent Registered Members
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-gray-200 text-sm sm:text-base">
          <thead className="bg-green-100 text-green-800 uppercase font-semibold">
            <tr>
              <th className="px-3 sm:px-6 py-3 text-left whitespace-nowrap">First Name</th>
              <th className="px-3 sm:px-6 py-3 text-left whitespace-nowrap">Last Name</th>
              <th className="px-3 sm:px-6 py-3 text-left whitespace-nowrap">Email</th>
              <th className="px-3 sm:px-6 py-3 text-left whitespace-nowrap">Phone</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-700">
            {members.map((member, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-3 sm:px-6 py-4">{member.firstName}</td>
                <td className="px-3 sm:px-6 py-4">{member.lastName}</td>
                <td className="px-3 sm:px-6 py-4">{member.email}</td>
                <td className="px-3 sm:px-6 py-4">{member.phone}</td>
              </tr>
            ))}
            {members.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500">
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
