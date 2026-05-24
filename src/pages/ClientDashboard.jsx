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

    const invoiceId = `INV-${order.id.slice(0, 8).toUpperCase()}`;
    const amount = order.budget || "Not mentioned";

    doc.setFillColor(37, 99, 235);
    doc.rect(0, 0, 210, 35, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.text("Nexvo Studio", 15, 18);

    doc.setFontSize(11);
    doc.text("Premium Design & Digital Services", 15, 27);

    doc.setFontSize(18);
    doc.text("INVOICE", 160, 18);

    doc.setFontSize(10);
    doc.text(invoiceId, 160, 27);

    doc.setTextColor(15, 23, 42);

    doc.setFontSize(11);
    doc.text(`Order ID: ${order.id}`, 15, 50);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 15, 58);
    doc.text(`Status: ${order.status || "N/A"}`, 15, 66);

    doc.setDrawColor(226, 232, 240);
    doc.line(15, 75, 195, 75);

    doc.setFontSize(14);
    doc.text("Bill To", 15, 88);

    doc.setFontSize(11);
    doc.text(`Name: ${order.clientName || "N/A"}`, 15, 100);
    doc.text(`Email: ${order.email || order.clientEmail || "N/A"}`, 15, 108);
    doc.text(`Phone: ${order.phone || "N/A"}`, 15, 116);

    doc.setFontSize(14);
    doc.text("Project Summary", 15, 135);

    doc.setFillColor(241, 245, 249);
    doc.rect(15, 145, 180, 12, "F");

    doc.setFontSize(11);
    doc.text("Service", 20, 153);
    doc.text("Project", 75, 153);
    doc.text("Amount", 160, 153);

    doc.setDrawColor(226, 232, 240);
    doc.line(15, 157, 195, 157);

    doc.text(order.service || "N/A", 20, 168);

    const projectTitle = order.projectTitle || "N/A";
    const wrappedProject = doc.splitTextToSize(projectTitle, 70);
    doc.text(wrappedProject, 75, 168);

    doc.text(`Rs. ${amount}`, 160, 168);

    doc.line(15, 188, 195, 188);

    doc.setFontSize(13);
    doc.text("Total", 130, 200);

    doc.setFontSize(16);
    doc.setTextColor(37, 99, 235);
    doc.text(`Rs. ${amount}`, 160, 200);

    doc.setTextColor(15, 23, 42);

    doc.setFontSize(11);
    doc.text(`Deadline: ${order.deadline || "Not mentioned"}`, 15, 215);

    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(
      "Thank you for choosing Nexvo Studio. We appreciate your business!",
      15,
      270
    );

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