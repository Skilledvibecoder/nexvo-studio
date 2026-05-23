import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase";
import { Link } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function Dashboard() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const orderList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setOrders(orderList);
    });

    return () => unsubscribe();
  }, []);

  const pendingOrders = orders.filter((order) => order.status === "Pending");
  const processingOrders = orders.filter(
    (order) => order.status === "Processing"
  );
  const completedOrders = orders.filter(
    (order) => order.status === "Completed"
  );

  const recentOrders = orders.slice(0, 5);

  const statusChartData = [
    { name: "Pending", value: pendingOrders.length },
    { name: "Processing", value: processingOrders.length },
    { name: "Completed", value: completedOrders.length },
  ];

  const serviceCounts = orders.reduce((acc, order) => {
    const serviceName = order.service || "Unknown";
    acc[serviceName] = (acc[serviceName] || 0) + 1;
    return acc;
  }, {});

  const topServiceData = Object.entries(serviceCounts).map(([name, value]) => ({
    name,
    value,
  }));

  const COLORS = ["#facc15", "#3b82f6", "#22c55e"];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Nexvo Dashboard 🚀</h1>
        <p className="text-slate-400 mt-2">
          Overview of your freelance business performance.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-5">
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <p className="text-slate-400">Total Orders</p>
          <h2 className="text-3xl font-bold mt-2">{orders.length}</h2>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <p className="text-slate-400">Pending Orders</p>
          <h2 className="text-3xl font-bold mt-2">{pendingOrders.length}</h2>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <p className="text-slate-400">Processing</p>
          <h2 className="text-3xl font-bold mt-2">{processingOrders.length}</h2>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <p className="text-slate-400">Completed</p>
          <h2 className="text-3xl font-bold mt-2">{completedOrders.length}</h2>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-10">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-5">Orders by Status</h2>

          {orders.length === 0 ? (
            <p className="text-slate-400">No chart data yet.</p>
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusChartData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={90}
                    label
                  >
                    {statusChartData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-5">Top Services</h2>

          {topServiceData.length === 0 ? (
            <p className="text-slate-400">No service data yet.</p>
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topServiceData}>
                  <XAxis dataKey="name" tick={{ fill: "#94a3b8" }} />
                  <YAxis tick={{ fill: "#94a3b8" }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-10">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-5">Recent 5 Orders</h2>

          <div className="space-y-4">
            {recentOrders.length === 0 ? (
              <p className="text-slate-400">No orders yet</p>
            ) : (
              recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-slate-800 rounded-xl p-4 flex justify-between items-center"
                >
                  <div>
                    <h3 className="font-bold">{order.projectTitle}</h3>
                    <p className="text-slate-400 text-sm">
                      {order.clientName} • {order.service}
                    </p>
                    <p className="text-yellow-400 text-sm mt-1">
                      {order.status}
                    </p>
                  </div>

                  <Link
                    to={`/dashboard/order/${order.id}`}
                    className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm"
                  >
                    View
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-5">Quick Actions</h2>

          <div className="grid gap-4">
            <Link
              to="/dashboard/orders"
              className="bg-slate-800 hover:bg-slate-700 p-4 rounded-xl"
            >
              View All Orders
            </Link>

            <Link
              to="/dashboard/users"
              className="bg-slate-800 hover:bg-slate-700 p-4 rounded-xl"
            >
              Manage Users
            </Link>

            <Link
              to="/dashboard/add-service"
              className="bg-slate-800 hover:bg-slate-700 p-4 rounded-xl"
            >
              Add New Service
            </Link>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default Dashboard;