import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { toast } from "react-toastify";

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      const orderRef = doc(db, "orders", id);
      const orderSnap = await getDoc(orderRef);

      if (orderSnap.exists()) {
        const orderData = {
          id: orderSnap.id,
          ...orderSnap.data(),
        };

        setOrder(orderData);

        if (orderData.status === "Pending") {
          await updateDoc(orderRef, {
            status: "Processing",
          });

          setOrder({
            ...orderData,
            status: "Processing",
          });
        }
      }
    };

    fetchOrder();
  }, [id]);

  const markCompleted = async () => {
    const orderRef = doc(db, "orders", id);

    await updateDoc(orderRef, {
      status: "Completed",
    });

    toast.success("Order marked as completed ✅");

    navigate("/dashboard/orders");
  };

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading order...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <button
        onClick={() => navigate("/dashboard/orders")}
        className="mb-6 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg"
      >
        ← Back to Orders
      </button>

      <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-6">
          Order Details
        </h1>

        <div className="grid md:grid-cols-2 gap-5 text-slate-300">
          <p>
            <b className="text-white">Client:</b>{" "}
            {order.clientName}
          </p>

          <p>
            <b className="text-white">Email:</b>{" "}
            {order.email}
          </p>

          <p>
            <b className="text-white">Phone:</b>{" "}
            {order.phone}
          </p>

          <p>
            <b className="text-white">Service:</b>{" "}
            {order.service}
          </p>

          <p>
            <b className="text-white">Business:</b>{" "}
            {order.businessName}
          </p>

          <p>
            <b className="text-white">Project:</b>{" "}
            {order.projectTitle}
          </p>

          <p>
            <b className="text-white">Budget:</b>{" "}
            {order.budget}
          </p>

          <p>
            <b className="text-white">Deadline:</b>{" "}
            {order.deadline}
          </p>

          <p>
            <b className="text-white">Status:</b>{" "}
            <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">
              {order.status}
            </span>
          </p>
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-bold mb-2">
            Client Requirement
          </h2>

          <p className="bg-slate-800 p-4 rounded-xl text-slate-300">
            {order.description}
          </p>
        </div>

        {order.status !== "Completed" && (
          <button
            onClick={markCompleted}
            className="mt-8 w-full bg-green-600 hover:bg-green-700 py-3 rounded-xl font-semibold"
          >
            Mark as Completed
          </button>
        )}
      </div>
    </div>
  );
}

export default OrderDetails;