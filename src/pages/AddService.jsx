import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  onSnapshot,
  orderBy,
  query,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { toast } from "react-toastify";
import AdminLayout from "../components/AdminLayout";

function AddService() {
  const [services, setServices] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [service, setService] = useState({
    title: "",
    desc: "",
    price: "",
    imageUrl: "",
  });

  useEffect(() => {
    const q = query(collection(db, "services"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const serviceList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setServices(serviceList);
    });

    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    setService({
      ...service,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setService({
      title: "",
      desc: "",
      price: "",
      imageUrl: "",
    });

    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateDoc(doc(db, "services", editingId), {
          title: service.title,
          desc: service.desc,
          price: service.price,
          imageUrl: service.imageUrl,
          updatedAt: new Date(),
        });

        toast.success("Service updated successfully ✅");
      } else {
        await addDoc(collection(db, "services"), {
          title: service.title,
          desc: service.desc,
          price: service.price,
          imageUrl: service.imageUrl,
          createdAt: new Date(),
        });

        toast.success("Service added successfully 🚀");
      }

      resetForm();
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);

    setService({
      title: item.title || "",
      desc: item.desc || "",
      price: item.price || "",
      imageUrl: item.imageUrl || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "services", id));
      toast.success("Service deleted successfully");
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete service");
    }
  };

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-6">
        {editingId ? "Edit Service" : "Add Service"}
      </h1>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-2xl mb-10">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Service Name"
            value={service.title}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-slate-800 outline-none text-white"
            required
          />

          <textarea
            name="desc"
            placeholder="Service Description"
            value={service.desc}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-slate-800 outline-none text-white"
            rows="4"
            required
          ></textarea>

          <input
            type="text"
            name="price"
            placeholder="Starting Price e.g. ₹499"
            value={service.price}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-slate-800 outline-none text-white"
            required
          />

          <input
            type="text"
            name="imageUrl"
            placeholder="Image URL"
            value={service.imageUrl}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-slate-800 outline-none text-white"
          />

          {service.imageUrl && (
            <img
              src={service.imageUrl}
              alt="Preview"
              className="w-full h-48 object-cover rounded-xl border border-slate-700"
            />
          )}

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold"
            >
              {editingId ? "Update Service" : "Add Service"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="flex-1 bg-slate-700 hover:bg-slate-600 py-3 rounded-xl font-semibold"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-5">All Services</h2>

        {services.length === 0 ? (
          <p className="text-slate-400">No services added yet.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((item) => (
              <div
                key={item.id}
                className="bg-slate-800 border border-slate-700 rounded-2xl p-4"
              >
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-40 object-cover rounded-xl mb-4"
                  />
                ) : (
                  <div className="w-full h-40 bg-slate-700 rounded-xl mb-4 flex items-center justify-center text-slate-400">
                    No Image
                  </div>
                )}

                <h3 className="text-xl font-bold">{item.title}</h3>

                <p className="text-slate-400 mt-2 min-h-[70px]">
                  {item.desc}
                </p>

                <p className="text-blue-400 font-bold mt-3">
                  Starting {item.price}
                </p>

                <div className="flex gap-3 mt-5">
                  <button
                    onClick={() => handleEdit(item)}
                    className="flex-1 bg-yellow-600 hover:bg-yellow-700 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default AddService;