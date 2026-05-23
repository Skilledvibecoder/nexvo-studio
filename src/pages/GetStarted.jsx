import { Link } from "react-router-dom";

function GetStarted() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">

      <div className="max-w-5xl w-full">

        <div className="text-center mb-14">

          <h1 className="text-5xl font-bold">
            Get Started
          </h1>

          <p className="text-slate-400 mt-4 text-lg">
            Choose how you want to continue
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center">

            <div className="text-6xl mb-5">👤</div>

            <h2 className="text-3xl font-bold">
              Client Access
            </h2>

            <p className="text-slate-400 mt-4">
              Register or login as a client to place orders,
              track projects and submit reviews.
            </p>

            <div className="mt-8 flex flex-col gap-4">

              <Link
                to="/client-login"
                className="bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold"
              >
                Client Login
              </Link>

              <Link
                to="/client-register"
                className="bg-slate-800 hover:bg-slate-700 py-3 rounded-xl font-semibold"
              >
                Client Register
              </Link>

            </div>

          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center">

            <div className="text-6xl mb-5">🛡️</div>

            <h2 className="text-3xl font-bold">
              Admin Access
            </h2>

            <p className="text-slate-400 mt-4">
              Secure admin dashboard access with special admin code verification.
            </p>

            <div className="mt-8 flex flex-col gap-4">

              <Link
                to="/login"
                className="bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold"
              >
                Admin Login
              </Link>

              <Link
                to="/register"
                className="bg-slate-800 hover:bg-slate-700 py-3 rounded-xl font-semibold"
              >
                Admin Register
              </Link>

            </div>

          </div>

        </div>

        <div className="text-center mt-10">

          <Link
            to="/"
            className="inline-block bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-xl"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default GetStarted;