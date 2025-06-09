import React, { useEffect, useState } from 'react';
import axios from 'axios';

function OrderDetailsTable() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:4000/api/order')
      .then(response => {
        setOrders(response.data || []);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching orders:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center py-6">Loading...</p>;

  return (
    <div className="p-4 overflow-x-auto bg-white rounded-lg shadow-md font-poppins">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">All Orders</h2>
      <table className="min-w-full table-auto border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-600">Name</th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-600">Phone</th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-600">Address</th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-600">Items</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center py-6 text-gray-500">No orders found</td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr key={order._id} className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">{order.name}</td>
                <td className="border border-gray-300 px-4 py-2">{order.phone}</td>
                <td className="border border-gray-300 px-4 py-2">{order.address}</td>
                <td className="border border-gray-300 px-4 py-2">
                  <ul className="list-disc pl-5 space-y-1">
                    {order.items?.map((item, i) => (
                      <li key={i}>
                        {item.name} × {item.quantity}
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default OrderDetailsTable;
