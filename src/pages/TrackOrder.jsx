import { useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { toast } from "react-toastify";
import ClientNavbar from "../components/ClientNavbar";

function TrackOrder() {
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState(null);

  const handleTrack = async (e) => {
    e.preventDefault();

    try {
      const q = query(collection(db, "orders"), where("phone", "==", phone));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        toast.error("No order found");
        setOrder(null);
        return;
      }

      const orderData = snapshot.docs[0].data();
      setOrder(orderData);
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <ClientNavbar />

      <section className="px-5 md:px-8 py-10 md:py-12">
        <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Track Your Order
          </h1>

          <p className="text-slate-400 mb-8 text-sm md:text-base">
            Enter your phone number to check your order status.
          </p>

          <form
            onSubmit={handleTrack}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="text"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="flex-1 p-3 rounded-lg bg-slate-800 outline-none"
              required
            />

            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg">
              Track
            </button>
          </form>

          {order && (
            <div className="mt-8 bg-slate-800 rounded-2xl p-5 md:p-6 space-y-3 text-sm md:text-base">
              <p>
                <b>Client:</b> {order.clientName}
              </p>

              <p>
                <b>Service:</b> {order.service}
              </p>

              <p>
                <b>Project:</b> {order.projectTitle}
              </p>

              <p>
                <b>Deadline:</b> {order.deadline}
              </p>

              <p>
                <b>Status:</b>{" "}
                <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">
                  {order.status}
                </span>
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default TrackOrder;