import { useEffect, useState } from "react";
import { FaChartBar, FaUser, FaFileAlt } from "react-icons/fa";
import axios from "axios";

const Card1 = () => {
  const [data, setData] = useState({
    totalIncome: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalItems: 0
  });

  useEffect(() => {
    axios.get("http://localhost:4000/api/summary")
      .then(res => {
        setData(prev => ({
          ...prev,
          totalOrders: res.data.totalOrders,
          totalUsers: res.data.totalUsers,
          totalItems: res.data.totalProducts,
          totalIncome: res.data.totalIncome || 0,
        }));
      })
      .catch(err => console.error("Dashboard fetch error:", err));
  }, []);

  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      
      {/* ✅ Total Income */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-6 rounded-2xl shadow-lg flex items-center justify-between">
        <div>
          <h4 className="text-sm opacity-80">Total Income</h4>
          <h2 className="text-3xl font-bold">
            ₹ {Number(data.totalIncome).toLocaleString("en-IN")}
          </h2>
          <p className="text-sm mt-1">▲ +20% Since last month</p>
        </div>
        <FaChartBar className="text-4xl opacity-70" />
      </div>

      {/* ✅ Total Orders */}
      <div className="bg-white p-6 rounded-2xl shadow-md flex justify-between items-center">
        <div>
          <h4 className="text-sm text-gray-500">Total orders</h4>
          <h2 className="text-xl font-semibold">{data.totalOrders}</h2>
          <p className="text-sm text-red-500 mt-1">Total orders placed</p>
        </div>
        <div className="flex gap-1 items-end h-16">
          {[60, 50, 70, 40, 65].map((h, i) => (
            <div
              key={i}
              className="w-1.5 bg-indigo-500 rounded"
              style={{ height: `${h}%` }}
            ></div>
          ))}
        </div>
      </div>

      {/* ✅ Total Users */}
      <div className="bg-white p-6 rounded-2xl shadow-md flex justify-between items-center">
        <div>
          <h4 className="text-sm text-gray-500">Total users</h4>
          <h2 className="text-xl font-semibold">{data.totalUsers}</h2>
          <p className="text-sm text-green-500 mt-1">Users registered</p>
        </div>
        <div className="bg-purple-100 p-3 rounded-full">
          <FaUser className="text-purple-600 text-xl" />
        </div>
      </div>

      {/* ✅ Total Items */}
      <div className="bg-white p-6 rounded-2xl shadow-md flex justify-between items-center">
        <div>
          <h4 className="text-sm text-gray-500">Total items added</h4>
          <h2 className="text-xl font-semibold">{data.totalItems}</h2>
          <p className="text-sm text-green-500 mt-1">Since last month</p>
        </div>
        <div className="bg-purple-100 p-3 rounded-full">
          <FaFileAlt className="text-purple-600 text-xl" />
        </div>
      </div>
    </div>
  );
};

export default Card1;
