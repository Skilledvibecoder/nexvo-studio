import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import ClientNavbar from "../components/ClientNavbar";

function Home() {
  const [completedCount, setCompletedCount] = useState(0);
  const [happyClients, setHappyClients] = useState(0);
  const [clientRating, setClientRating] = useState(5.0);
  const [yearsExperience] = useState(2);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "orders"), (snapshot) => {
      const orders = snapshot.docs.map((doc) => doc.data());

      const completedOrders = orders.filter(
        (order) => order.status === "Completed"
      );

      setCompletedCount(completedOrders.length);

      const uniqueClients = [
        ...new Set(orders.map((order) => order.clientName)),
      ];

      setHappyClients(uniqueClients.length);

      if (completedOrders.length > 0) {
        setClientRating(4.9);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <ClientNavbar />

      <section className="px-5 md:px-8 py-16 md:py-24 text-center">
        <h2 className="text-3xl md:text-5xl font-bold max-w-4xl mx-auto">
          Premium Design & Digital Services for Your Business
        </h2>

        <p className="text-slate-400 mt-6 max-w-2xl mx-auto text-sm md:text-base">
          Logo design, posters, UI/UX, thumbnails, web development,
          reel editing, video editing and photo editing —
          all in one place.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/services"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold"
          >
            View Services
          </Link>

          <Link
            to="/get-started"
            className="bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-xl font-semibold"
          >
            Get Started
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 px-5 md:px-8 pb-20">
        {[
          [`${completedCount}+`, "Projects Completed"],
          [`${happyClients}+`, "Happy Clients"],
          [clientRating.toFixed(1), "Client Rating"],
          [`${yearsExperience}+`, "Years Experience"],
        ].map((item) => (
          <div
            key={item[1]}
            className="bg-slate-900 p-6 rounded-2xl border border-slate-800 text-center"
          >
            <h3 className="text-4xl font-bold text-blue-500">{item[0]}</h3>

            <p className="text-slate-400 mt-2">{item[1]}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Home;