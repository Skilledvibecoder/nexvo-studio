import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase";
import { Link } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";

function Orders() {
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

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">
        Orders Management
      </h1>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-3">Client</th>
                <th className="py-3">Service</th>
                <th className="py-3">Project</th>
                <th className="py-3">Budget</th>
                <th className="py-3">Deadline</th>
                <th className="py-3">Status</th>
                <th className="py-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-slate-800"
                >
                  <td className="py-4">{order.clientName}</td>

                  <td className="py-4">{order.service}</td>

                  <td className="py-4">{order.projectTitle}</td>

                  <td className="py-4">{order.budget}</td>

                  <td className="py-4">{order.deadline}</td>

                  <td className="py-4">
                    <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm">
                      {order.status}
                    </span>
                  </td>

                  <td className="py-4">
                    <Link
                      to={`/dashboard/order/${order.id}`}
                      className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm"
                    >
                      View Order
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export default Orders;