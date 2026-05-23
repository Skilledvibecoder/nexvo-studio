import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  updateDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../firebase";
import { toast } from "react-toastify";
import AdminLayout from "../components/AdminLayout";

function UsersManagement() {
  const [clients, setClients] = useState([]);
  const [admins, setAdmins] = useState([]);

  useEffect(() => {
    const clientsQuery = query(
      collection(db, "clients"),
      orderBy("createdAt", "desc")
    );

    const adminsQuery = query(
      collection(db, "users"),
      orderBy("createdAt", "desc")
    );

    const unsubClients = onSnapshot(clientsQuery, (snapshot) => {
      const activeClients = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((user) => user.status !== "deleted");

      setClients(activeClients);
    });

    const unsubAdmins = onSnapshot(adminsQuery, (snapshot) => {
      const activeAdmins = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((user) => user.status !== "deleted");

      setAdmins(activeAdmins);
    });

    return () => {
      unsubClients();
      unsubAdmins();
    };
  }, []);

  const markDeleted = async (collectionName, id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete/block this user?"
    );

    if (!confirmDelete) return;

    await updateDoc(doc(db, collectionName, id), {
      status: "deleted",
      deletedAt: new Date(),
    });

    toast.success("User deleted/blocked successfully");
  };

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">Users Management</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-5">Client Users</h2>

          <div className="space-y-4">
            {clients.length === 0 ? (
              <p className="text-slate-400">No clients found</p>
            ) : (
              clients.map((client) => (
                <div key={client.id} className="bg-slate-800 p-4 rounded-xl">
                  <p>
                    <b>Name:</b> {client.name}
                  </p>
                  <p>
                    <b>Email:</b> {client.email}
                  </p>
                  <p>
                    <b>Role:</b> {client.role || "client"}
                  </p>
                  <p>
                    <b>Status:</b> {client.status || "active"}
                  </p>

                  <button
                    onClick={() => markDeleted("clients", client.id)}
                    className="mt-3 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                  >
                    Delete / Block Client
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-5">Admin Users</h2>

          <div className="space-y-4">
            {admins.length === 0 ? (
              <p className="text-slate-400">No admins found</p>
            ) : (
              admins.map((admin) => (
                <div key={admin.id} className="bg-slate-800 p-4 rounded-xl">
                  <p>
                    <b>Name:</b> {admin.name}
                  </p>
                  <p>
                    <b>Email:</b> {admin.email}
                  </p>
                  <p>
                    <b>Role:</b> {admin.role || "admin"}
                  </p>
                  <p>
                    <b>Status:</b> {admin.status || "active"}
                  </p>

                  <button
                    onClick={() => markDeleted("users", admin.id)}
                    className="mt-3 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                  >
                    Delete / Block Admin
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default UsersManagement;