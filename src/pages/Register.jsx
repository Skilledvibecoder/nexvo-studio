import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import {
  doc,
  setDoc,
  collection,
  query,
  where,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [adminCode, setAdminCode] = useState("");

  const navigate = useNavigate();

  const handleRequestAdminCode = () => {
    const ownerNumber = "917806968998";

    const message = `Hi Suresh, I need an admin code for Nexvo Studio.%0AName: ${name}%0AEmail: ${email}`;

    window.open(`https://wa.me/${ownerNumber}?text=${message}`, "_blank");
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const enteredCode = adminCode.trim().toUpperCase();

      if (!enteredCode) {
        toast.error("Please enter admin code");
        return;
      }

      const codeQuery = query(
        collection(db, "adminCodes"),
        where("code", "==", enteredCode)
      );

      const codeSnapshot = await getDocs(codeQuery);

      if (codeSnapshot.empty) {
        toast.error("Admin code not found. Check Firestore code value.");
        return;
      }

      const codeDoc = codeSnapshot.docs[0];
      const codeData = codeDoc.data();

      if (codeData.used === true) {
        toast.error("Admin code already used");
        return;
      }

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await setDoc(doc(db, "users", userCredential.user.uid), {
        name,
        email,
        role: "admin",
        status: "active",
        adminCode: enteredCode,
        createdAt: new Date(),
      });

      await updateDoc(doc(db, "adminCodes", codeDoc.id), {
        used: true,
        usedBy: email,
        usedAt: new Date(),
      });

      toast.success("Admin account created successfully 🚀");

      navigate("/dashboard");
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
            Admin Register
          </h1>

          <form onSubmit={handleRegister} className="space-y-4">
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

            <input
              type="text"
              placeholder="Enter Admin Code"
              className="w-full p-3 rounded-lg bg-slate-800 text-white outline-none uppercase"
              value={adminCode}
              onChange={(e) => setAdminCode(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={handleRequestAdminCode}
              className="w-full bg-green-600 hover:bg-green-700 transition-all text-white p-3 rounded-lg font-semibold"
            >
              Request Admin Code on WhatsApp
            </button>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white p-3 rounded-lg font-semibold"
            >
              Register as Admin
            </button>
          </form>

          <p className="text-slate-400 mt-5 text-center">
            Already have admin account?{" "}
            <Link to="/login" className="text-blue-500">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;