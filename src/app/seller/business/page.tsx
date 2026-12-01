"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";

type BusinessProfile = {
  sellerId: string;
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  category: string;
  description: string;
  logo: string;
};

export default function SellerBusinessPage() {
  const { user, loading } = useAuth();

  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [category, setCategory] = useState("General");
  const [description, setDescription] = useState("");
  const [logo, setLogo] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!user) return;

    setOwnerName(user.fullName);
    setEmail(user.email);
    setPhone(user.phone);

    const saved = localStorage.getItem(
      "crownmall-seller-business"
    );

    if (!saved) return;

    try {
      const profiles: BusinessProfile[] =
        JSON.parse(saved);

      const profile = profiles.find(
        (item) => item.sellerId === user.id
      );

      if (!profile) return;

      setBusinessName(profile.businessName);
      setOwnerName(profile.ownerName);
      setEmail(profile.email);
      setPhone(profile.phone);
      setAddress(profile.address);
      setCity(profile.city);
      setState(profile.state);
      setCategory(profile.category);
      setDescription(profile.description);
      setLogo(profile.logo);
    } catch {
      localStorage.removeItem(
        "crownmall-seller-business"
      );
    }
  }, [user]);

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 p-10 text-center">
        <div className="text-5xl">👑</div>
        <h1 className="mt-4 text-2xl font-black">
          Loading Seller Center...
        </h1>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-lg rounded-3xl bg-white p-8 text-center shadow-lg">
          <div className="text-6xl">🏪</div>

          <h1 className="mt-4 text-3xl font-black">
            Seller Login Required
          </h1>

          <p className="mt-3 text-gray-500">
            Please login before accessing your business profile.
          </p>

          <Link
            href="/auth-test"
            className="mt-6 inline-block rounded-xl bg-blue-700 px-6 py-3 font-bold text-white"
          >
            Login
          </Link>
        </div>
      </main>
    );
  }

  const saveProfile = () => {
    if (!businessName.trim()) {
      setMessage("❌ Please enter your business name.");
      return;
    }

    const profile: BusinessProfile = {
      sellerId: user.id,
      businessName: businessName.trim(),
      ownerName: ownerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      state: state.trim(),
      category,
      description: description.trim(),
      logo: logo.trim(),
    };

    const saved = localStorage.getItem(
      "crownmall-seller-business"
    );

    let profiles: BusinessProfile[] = [];

    if (saved) {
      try {
        profiles = JSON.parse(saved);
      } catch {
        profiles = [];
      }
    }

    const otherProfiles = profiles.filter(
      (item) => item.sellerId !== user.id
    );

    localStorage.setItem(
      "crownmall-seller-business",
      JSON.stringify([...otherProfiles, profile])
    );

    setMessage("✅ Business profile saved successfully!");
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-16">

      {/* HEADER */}
      <section className="bg-blue-700 px-4 py-8 text-white">
        <div className="mx-auto max-w-6xl">

          <Link
            href="/seller"
            className="text-sm font-semibold text-blue-100"
          >
            ← Back to Seller Dashboard
          </Link>

          <div className="mt-5">
            <p className="text-blue-100">
              Welcome, {user.fullName}
            </p>

            <h1 className="mt-1 text-3xl font-black sm:text-4xl">
              Business Profile 🏪
            </h1>

            <p className="mt-2 text-blue-100">
              Tell customers about your business.
            </p>
          </div>

        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-8">

        {/* PROFILE STATUS */}
        <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-5">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🛡️</span>

            <div>
              <p className="font-black text-gray-900">
                Business verification
              </p>

              <p className="mt-1 text-sm text-gray-600">
                Your profile can be completed now.
                Formal business verification will be added
                later.
              </p>

              <span className="mt-3 inline-flex rounded-full bg-yellow-100 px-3 py-1 text-xs font-black text-yellow-700">
                Not Verified
              </span>
            </div>
          </div>
        </div>

        {/* FORM */}
        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm sm:p-8">

          <h2 className="text-2xl font-black">
            Business Information
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Keep your business information accurate.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">

            <div className="sm:col-span-2">
              <label className="mb-2 block font-semibold">
                Business / Store Name
              </label>

              <input
                value={businessName}
                onChange={(e) =>
                  setBusinessName(e.target.value)
                }
                placeholder="e.g. Crown Fashion Store"
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Owner Name
              </label>

              <input
                value={ownerName}
                onChange={(e) =>
                  setOwnerName(e.target.value)
                }
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Business Category
              </label>

              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
              >
                <option>General</option>
                <option>Electronics</option>
                <option>Fashion</option>
                <option>Shoes</option>
                <option>Home</option>
                <option>Gadgets</option>
                <option>Beauty</option>
                <option>Vehicles</option>
                <option>Groceries</option>
                <option>Services</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Business Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Business Phone
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block font-semibold">
                Business Address
              </label>

              <input
                value={address}
                onChange={(e) =>
                  setAddress(e.target.value)
                }
                placeholder="Street address"
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                City
              </label>

              <input
                value={city}
                onChange={(e) =>
                  setCity(e.target.value)
                }
                placeholder="e.g. Ilorin"
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                State
              </label>

              <input
                value={state}
                onChange={(e) =>
                  setState(e.target.value)
                }
                placeholder="e.g. Kwara"
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block font-semibold">
                Store Logo / Image URL
              </label>

              <input
                value={logo}
                onChange={(e) =>
                  setLogo(e.target.value)
                }
                placeholder="Paste an image URL for now"
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block font-semibold">
                Business Description
              </label>

              <textarea
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                placeholder="Tell customers what your business sells..."
                rows={5}
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

          </div>

          {message && (
            <div className="mt-5 rounded-xl bg-gray-100 p-4 text-center font-semibold">
              {message}
            </div>
          )}

          <button
            onClick={saveProfile}
            className="mt-6 w-full rounded-xl bg-blue-700 py-4 font-black text-white transition hover:bg-blue-800"
          >
            💾 Save Business Profile
          </button>

        </section>

        {/* FUTURE VERIFICATION */}
        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm">

          <div className="flex items-start gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl">
              🛡️
            </div>

            <div>
              <h2 className="font-black">
                Business Verification
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                After your profile is complete, CROWNMALL
                will allow you to submit your business for
                verification.
              </p>

              <p className="mt-2 text-xs font-semibold text-gray-400">
                Coming in the seller verification system.
              </p>
            </div>

          </div>

        </section>

      </div>
    </main>
  );
}
