import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

function ClientRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        await setDoc(doc(db, "clients", userCredential.user.uid), {
          name,
          email,
          role: "client",
          status: "active",
          createdAt: new Date(),
        });

      toast.success("Client account created 🚀");

      navigate("/client-dashboard");

    } catch (error) {

      toast.error(error.message);

    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        <Link
          to="/get-started"
          className="inline-block mb-5 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg"
        >
          ← Back
        </Link>

        <div className="bg-slate-900 p-8 rounded-2xl shadow-2xl border border-slate-800">

          <h1 className="text-3xl font-bold text-white text-center mb-6">
            Client Register
          </h1>

          <form
            onSubmit={handleRegister}
            className="space-y-4"
          >

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-slate-800 text-white outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 rounded-lg bg-slate-800 text-white outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 rounded-lg bg-slate-800 text-white outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold"
            >
              Register
            </button>

          </form>

          <p className="text-slate-400 mt-5 text-center">
            Already have an account?{" "}
            <Link
              to="/client-login"
              className="text-blue-500"
            >
              Login
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default ClientRegister;