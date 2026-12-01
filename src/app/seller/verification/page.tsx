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

type VerificationRecord = {
  sellerId: string;
  businessName: string;
  ownerName: string;
  category: string;
  email: string;
  phone: string;
  submittedAt: string;
  status: "Pending Review" | "Verified" | "Rejected";
  note: string;
};

export default function SellerVerificationPage() {
  const { user, loading } = useAuth();

  const [profile, setProfile] =
    useState<BusinessProfile | null>(null);

  const [verification, setVerification] =
    useState<VerificationRecord | null>(null);

  const [businessType, setBusinessType] =
    useState("Registered Business");

  const [registrationNumber, setRegistrationNumber] =
    useState("");

  const [additionalInfo, setAdditionalInfo] =
    useState("");

  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!user) return;

    const savedProfile = localStorage.getItem(
      "crownmall-seller-business"
    );

    if (savedProfile) {
      try {
        const profiles: BusinessProfile[] =
          JSON.parse(savedProfile);

        const sellerProfile = profiles.find(
          (item) => item.sellerId === user.id
        );

        if (sellerProfile) {
          setProfile(sellerProfile);
        }
      } catch {
        console.error(
          "CROWNMALL: Failed to load business profile."
        );
      }
    }

    const savedVerification = localStorage.getItem(
      "crownmall-seller-verification"
    );

    if (savedVerification) {
      try {
        const records: VerificationRecord[] =
          JSON.parse(savedVerification);

        const record = records.find(
          (item) => item.sellerId === user.id
        );

        if (record) {
          setVerification(record);
        }
      } catch {
        console.error(
          "CROWNMALL: Failed to load verification."
        );
      }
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
          <div className="text-6xl">🛡️</div>

          <h1 className="mt-4 text-3xl font-black">
            Seller Login Required
          </h1>

          <p className="mt-3 text-gray-500">
            Please login before accessing business verification.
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

  const submitVerification = () => {
    if (!profile) {
      setMessage(
        "❌ Please complete your Business Profile first."
      );
      return;
    }

    if (!registrationNumber.trim()) {
      setMessage(
        "❌ Please enter your business registration number."
      );
      return;
    }

    const record: VerificationRecord = {
      sellerId: user.id,
      businessName: profile.businessName,
      ownerName: profile.ownerName,
      category: profile.category,
      email: profile.email,
      phone: profile.phone,
      submittedAt: new Date().toISOString(),
      status: "Pending Review",
      note: additionalInfo.trim(),
    };

    const saved = localStorage.getItem(
      "crownmall-seller-verification"
    );

    let records: VerificationRecord[] = [];

    if (saved) {
      try {
        records = JSON.parse(saved);
      } catch {
        records = [];
      }
    }

    const otherRecords = records.filter(
      (item) => item.sellerId !== user.id
    );

    localStorage.setItem(
      "crownmall-seller-verification",
      JSON.stringify([...otherRecords, record])
    );

    setVerification(record);

    setMessage(
      "✅ Verification application submitted successfully."
    );
  };

  const statusClass =
    verification?.status === "Verified"
      ? "bg-green-100 text-green-700"
      : verification?.status === "Rejected"
      ? "bg-red-100 text-red-700"
      : "bg-yellow-100 text-yellow-700";

  return (
    <main className="min-h-screen bg-gray-50 pb-16">

      <section className="bg-blue-700 px-4 py-8 text-white">
        <div className="mx-auto max-w-4xl">

          <Link
            href="/seller"
            className="text-sm font-semibold text-blue-100"
          >
            ← Back to Seller Dashboard
          </Link>

          <p className="mt-5 text-blue-100">
            Welcome, {user.fullName}
          </p>

          <h1 className="mt-1 text-3xl font-black sm:text-4xl">
            Business Verification 🛡️
          </h1>

          <p className="mt-2 text-blue-100">
            Verify your business and build customer trust.
          </p>

        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-8">

        <section className="rounded-3xl bg-white p-6 shadow-sm">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
                🛡️
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Verification Status
                </p>

                <h2 className="mt-1 text-xl font-black">
                  {verification
                    ? verification.status
                    : "Not Submitted"}
                </h2>
              </div>

            </div>

            <span
              className={`inline-flex w-fit rounded-full px-4 py-2 text-sm font-black ${
                verification
                  ? statusClass
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {verification
                ? verification.status
                : "Not Verified"}
            </span>

          </div>

          {verification?.status === "Pending Review" && (
            <div className="mt-5 rounded-2xl bg-yellow-50 p-4">
              <p className="font-bold text-yellow-800">
                ⏳ Your application is under review.
              </p>

              <p className="mt-1 text-sm text-yellow-700">
                CROWNMALL will review your submitted
                business information.
              </p>
            </div>
          )}

          {verification?.status === "Verified" && (
            <div className="mt-5 rounded-2xl bg-green-50 p-4">
              <p className="font-bold text-green-800">
                ✅ Your business is verified.
              </p>

              <p className="mt-1 text-sm text-green-700">
                Your store can display the Verified Seller badge.
              </p>
            </div>
          )}

          {verification?.status === "Rejected" && (
            <div className="mt-5 rounded-2xl bg-red-50 p-4">
              <p className="font-bold text-red-800">
                ❌ Verification was not approved.
              </p>
            </div>
          )}

        </section>

        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm">

          <h2 className="text-xl font-black">
            Business Information
          </h2>

          {!profile ? (
            <div className="mt-5 rounded-2xl bg-yellow-50 p-5">

              <p className="font-bold text-yellow-800">
                ⚠️ Business Profile Required
              </p>

              <p className="mt-2 text-sm text-yellow-700">
                Complete your Business Profile before
                submitting verification.
              </p>

              <Link
                href="/seller/business"
                className="mt-4 inline-block rounded-xl bg-blue-700 px-5 py-3 font-bold text-white"
              >
                🏪 Complete Business Profile
              </Link>

            </div>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-bold uppercase text-gray-400">
                  Business Name
                </p>
                <p className="mt-1 font-bold">
                  {profile.businessName}
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-bold uppercase text-gray-400">
                  Owner
                </p>
                <p className="mt-1 font-bold">
                  {profile.ownerName}
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-bold uppercase text-gray-400">
                  Category
                </p>
                <p className="mt-1 font-bold">
                  {profile.category}
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-bold uppercase text-gray-400">
                  Location
                </p>
                <p className="mt-1 font-bold">
                  {profile.city}
                  {profile.city && profile.state ? ", " : ""}
                  {profile.state}
                </p>
              </div>

            </div>
          )}

        </section>

        {profile && !verification && (
          <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm sm:p-8">

            <h2 className="text-2xl font-black">
              Start Verification
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Provide the additional information required
              for your verification application.
            </p>

            <div className="mt-6 space-y-5">

              <div>
                <label className="mb-2 block font-semibold">
                  Business Type
                </label>

                <select
                  value={businessType}
                  onChange={(e) =>
                    setBusinessType(e.target.value)
                  }
                  className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
                >
                  <option>Registered Business</option>
                  <option>Sole Proprietorship</option>
                  <option>Limited Company</option>
                  <option>Partnership</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block font-semibold">
                  Business Registration Number
                </label>

                <input
                  value={registrationNumber}
                  onChange={(e) =>
                    setRegistrationNumber(e.target.value)
                  }
                  placeholder="Enter registration number"
                  className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold">
                  Additional Information
                </label>

                <textarea
                  value={additionalInfo}
                  onChange={(e) =>
                    setAdditionalInfo(e.target.value)
                  }
                  placeholder="Tell us anything else about your business..."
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
              onClick={submitVerification}
              className="mt-6 w-full rounded-xl bg-blue-700 py-4 font-black text-white"
            >
              🛡️ Submit for Verification
            </button>

          </section>
        )}

        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm">

          <h2 className="text-xl font-black">
            How Verification Works
          </h2>

          <div className="mt-5 space-y-4">

            <div className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 font-black text-blue-700">
                1
              </span>
              <div>
                <p className="font-bold">
                  Complete your Business Profile
                </p>
                <p className="text-sm text-gray-500">
                  Provide accurate business information.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 font-black text-blue-700">
                2
              </span>
              <div>
                <p className="font-bold">
                  Submit your application
                </p>
                <p className="text-sm text-gray-500">
                  CROWNMALL receives your information.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 font-black text-blue-700">
                3
              </span>
              <div>
                <p className="font-bold">
                  CROWNMALL reviews it
                </p>
                <p className="text-sm text-gray-500">
                  The verification team checks the information.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 font-black text-blue-700">
                4
              </span>
              <div>
                <p className="font-bold">
                  Receive your status
                </p>
                <p className="text-sm text-gray-500">
                  Approved sellers receive a Verified Seller badge.
                </p>
              </div>
            </div>

          </div>

        </section>

      </div>
    </main>
  );
}
