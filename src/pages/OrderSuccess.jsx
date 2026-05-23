import { Link, useLocation } from "react-router-dom";
import ClientNavbar from "../components/ClientNavbar";

function OrderSuccess() {
  const location = useLocation();

  const orderId = location.state?.orderId;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <ClientNavbar />

      <section className="px-5 md:px-8 py-10 md:py-12 flex items-center justify-center">
        <div className="max-w-xl w-full bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-green-400 mb-4">
            Order Submitted Successfully ✅
          </h1>

          <p className="text-slate-400 mb-6 text-sm md:text-base">
            Your order has been received. The freelancer will review it soon.
          </p>

          <div className="bg-slate-800 rounded-xl p-5 mb-6">
            <p className="text-slate-400">Your Order ID</p>

            <h2 className="text-lg md:text-2xl font-bold mt-2 break-all">
              {orderId || "Order ID not found"}
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            <Link
              to="/client-dashboard"
              className="bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold"
            >
              Go to Dashboard
            </Link>

            <Link
              to="/track-order"
              className="bg-slate-800 hover:bg-slate-700 py-3 rounded-xl font-semibold"
            >
              Track Order
            </Link>

            <a
              href={`https://wa.me/917806968998?text=Hi bro, I submitted an order. My Order ID is ${orderId}`}
              target="_blank"
              rel="noreferrer"
              className="bg-green-600 hover:bg-green-700 py-3 rounded-xl font-semibold"
            >
              Contact on WhatsApp
            </a>

            <Link
              to="/"
              className="bg-slate-800 hover:bg-slate-700 py-3 rounded-xl font-semibold"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default OrderSuccess;