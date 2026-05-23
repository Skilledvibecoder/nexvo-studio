import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import jsPDF from "jspdf";
import ClientNavbar from "../components/ClientNavbar";

function ClientDashboard() {
  const { currentUser, loading } = useAuth();
  const [myOrders, setMyOrders] = useState([]);

  useEffect(() => {
    if (loading || !currentUser) return;

    const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const orders = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      const filteredOrders = orders.filter(
        (order) =>
          order.clientId === currentUser.uid ||
          order.clientEmail === currentUser.email ||
          order.email === currentUser.email
      );

      setMyOrders(filteredOrders);
    });

    return () => unsubscribe();
  }, [currentUser, loading]);

  const downloadInvoice = (order) => {
    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text("Nexvo Studio", 20, 20);

    doc.setFontSize(16);
    doc.text("INVOICE", 20, 35);

    doc.setFontSize(11);
    doc.text(`Invoice ID: INV-${order.id.slice(0, 8).toUpperCase()}`, 20, 50);
    doc.text(`Order ID: ${order.id}`, 20, 60);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 70);

    doc.line(20, 78, 190, 78);

    doc.setFontSize(13);
    doc.text("Client Details", 20, 90);

    doc.setFontSize(11);
    doc.text(`Name: ${order.clientName || "N/A"}`, 20, 102);
    doc.text(`Email: ${order.email || order.clientEmail || "N/A"}`, 20, 112);
    doc.text(`Phone: ${order.phone || "N/A"}`, 20, 122);

    doc.setFontSize(13);
    doc.text("Project Details", 20, 140);

    doc.setFontSize(11);
    doc.text(`Service: ${order.service || "N/A"}`, 20, 152);
    doc.text(`Project: ${order.projectTitle || "N/A"}`, 20, 162);
    doc.text(`Budget: ${order.budget || "Not mentioned"}`, 20, 172);
    doc.text(`Deadline: ${order.deadline || "Not mentioned"}`, 20, 182);
    doc.text(`Status: ${order.status || "N/A"}`, 20, 192);

    doc.line(20, 205, 190, 205);

    doc.setFontSize(12);
    doc.text("Thank you for choosing Nexvo Studio!", 20, 220);

    doc.save(`invoice-${order.projectTitle || order.id}.pdf`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <ClientNavbar />

      <section className="px-5 md:px-8 py-8 md:py-10">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold">
            Client Dashboard
          </h1>

          <p className="text-slate-400 mt-1 text-sm md:text-base break-all">
            {currentUser?.email}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <p className="text-slate-400">My Orders</p>
            <h2 className="text-3xl font-bold mt-2">{myOrders.length}</h2>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <p className="text-slate-400">Processing</p>
            <h2 className="text-3xl font-bold mt-2">
              {myOrders.filter((order) => order.status === "Processing").length}
            </h2>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <p className="text-slate-400">Completed</p>
            <h2 className="text-3xl font-bold mt-2">
              {myOrders.filter((order) => order.status === "Completed").length}
            </h2>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6">
          <h2 className="text-2xl font-bold mb-5">My Order History</h2>

          {myOrders.length === 0 ? (
            <p className="text-slate-400">No orders found.</p>
          ) : (
            <div className="space-y-4">
              {myOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-slate-800 rounded-xl p-4 border border-slate-700"
                >
                  <h3 className="text-lg md:text-xl font-bold">
                    {order.projectTitle}
                  </h3>

                  <p className="text-slate-400 mt-1">
                    Service: {order.service}
                  </p>

                  <p className="text-slate-400">
                    Budget: {order.budget || "Not mentioned"}
                  </p>

                  <p className="text-slate-400">
                    Deadline: {order.deadline || "Not mentioned"}
                  </p>

                  <p className="mt-3">
                    Status:{" "}
                    <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">
                      {order.status}
                    </span>
                  </p>

                  {order.status === "Completed" && (
                    <button
                      onClick={() => downloadInvoice(order)}
                      className="mt-4 w-full sm:w-auto bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg font-semibold"
                    >
                      Download Invoice PDF
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default ClientDashboard;