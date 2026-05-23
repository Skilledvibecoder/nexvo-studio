import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import ClientNavbar from "../components/ClientNavbar";

function Order() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const selectedService = searchParams.get("service") || "";

  const [formData, setFormData] = useState({
    clientName: "",
    email: currentUser?.email || "",
    phone: "",
    businessName: "",
    projectTitle: "",
    budget: "",
    deadline: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const docRef = await addDoc(collection(db, "orders"), {
        clientId: currentUser?.uid,
        clientEmail: currentUser?.email,
        service: selectedService,
        ...formData,
        email: currentUser?.email || formData.email,
        status: "Pending",
        createdAt: new Date(),
      });

      navigate("/order-success", {
        state: {
          orderId: docRef.id,
          phone: formData.phone,
        },
      });

      setFormData({
        clientName: "",
        email: currentUser?.email || "",
        phone: "",
        businessName: "",
        projectTitle: "",
        budget: "",
        deadline: "",
        description: "",
      });
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <ClientNavbar />

      <section className="px-5 md:px-8 py-10 md:py-12">
        <div className="max-w-3xl mx-auto bg-slate-900 p-5 md:p-8 rounded-2xl border border-slate-800">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Place Your Order
          </h1>

          <p className="text-slate-400 mb-8 text-sm md:text-base">
            Fill your project requirements below.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block mb-2">Selected Service</label>

              <input
                type="text"
                value={selectedService}
                readOnly
                className="w-full p-3 rounded-lg bg-slate-800 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2">Client Name</label>

              <input
                type="text"
                name="clientName"
                placeholder="Your Name"
                value={formData.clientName}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-slate-800 outline-none"
                required
              />
            </div>

            <div>
              <label className="block mb-2">Email</label>

              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={formData.email}
                readOnly
                className="w-full p-3 rounded-lg bg-slate-800 outline-none cursor-not-allowed"
                required
              />
            </div>

            <div>
              <label className="block mb-2">Phone Number</label>

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-slate-800 outline-none"
                required
              />
            </div>

            <div>
              <label className="block mb-2">Business Name</label>

              <input
                type="text"
                name="businessName"
                placeholder="Business Name"
                value={formData.businessName}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-slate-800 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2">Project Title</label>

              <input
                type="text"
                name="projectTitle"
                placeholder="Project Title"
                value={formData.projectTitle}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-slate-800 outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2">Budget</label>

                <input
                  type="text"
                  name="budget"
                  placeholder="₹ Budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg bg-slate-800 outline-none"
                />
              </div>

              <div>
                <label className="block mb-2">Deadline</label>

                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg bg-slate-800 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block mb-2">Project Description</label>

              <textarea
                rows="6"
                name="description"
                placeholder="Explain your requirements..."
                value={formData.description}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-slate-800 outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold text-lg"
            >
              Submit Order
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Order;