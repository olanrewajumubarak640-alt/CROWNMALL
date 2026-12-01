"use client";

import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";

export default function AuthTestPage() {
  const { user, loading, register, login, logout } = useAuth();
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const testRegister = () => {
    const success = register(
      fullName,
      email,
      phone,
      password
    );
if (success) {
  window.location.href = "/";
} else {
      setMessage(
        "❌ This email is already registered."
      );
    }
  };

  const testLogin = () => {
    const success = login(email, password);

    if (success) {
      setMessage("✅ Login successful!");
    } else {
      setMessage(
        "❌ Incorrect email or password."
      );
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-10">
        <div className="mx-auto max-w-lg rounded-3xl bg-white p-8 text-center shadow-lg">
          <div className="text-5xl">👑</div>

          <h1 className="mt-3 text-3xl font-black text-gray-900">
            CROWNMALL
          </h1>

          <p className="mt-4 text-gray-500">
            Restoring your account...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-lg rounded-3xl bg-white p-8 shadow-lg">
        <div className="text-center">
          <div className="text-5xl">👑</div>

          <h1 className="mt-3 text-3xl font-black text-gray-900">
            CROWNMALL Auth Test
          </h1>

          <p className="mt-2 text-gray-500">
            Authentication persistence test
          </p>
        </div>

        {user ? (
          <div className="mt-8">
            <div className="rounded-2xl bg-green-50 p-5">
              <p className="font-bold text-green-700">
                ✅ Logged in successfully
              </p>

              <p className="mt-2 text-gray-700">
                Name: <strong>{user.fullName}</strong>
              </p>

              <p className="text-gray-700">
                Email: {user.email}
              </p>

              <p className="text-gray-700">
                Phone: {user.phone}
              </p>
            </div>

            <button
              onClick={() => {
                logout();
                setMessage(
                  "✅ Logged out successfully."
                );
              }}
              className="mt-5 w-full rounded-xl bg-red-600 py-3 font-bold text-white"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) =>
                setFullName(e.target.value)
              }
              className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
              className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
            />

            <button
              onClick={testRegister}
              className="w-full rounded-xl bg-blue-700 py-3 font-bold text-white hover:bg-blue-800"
            >
              👤 Test Register
            </button>

            <button
              onClick={testLogin}
              className="w-full rounded-xl bg-green-600 py-3 font-bold text-white hover:bg-green-700"
            >
              🔐 Test Login
            </button>
          </div>
        )}

        {message && (
          <div className="mt-5 rounded-xl bg-gray-100 p-4 text-center font-semibold">
            {message}
          </div>
        )}
      </div>
    </main>
  );
}
