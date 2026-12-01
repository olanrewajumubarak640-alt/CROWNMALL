"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const sellerLinks = [
  { href: "/seller", icon: "📊", label: "Dashboard" },
  { href: "/seller/products", icon: "📦", label: "My Products" },
  { href: "/seller/orders", icon: "🛒", label: "Orders" },
  { href: "/seller/business", icon: "🏪", label: "Business Profile" },
  { href: "/seller/verification", icon: "🛡️", label: "Business Verification" },
  { href: "/seller/subscription", icon: "⭐", label: "Subscription" },
  { href: "/seller/settings", icon: "⚙️", label: "Seller Settings" },
];

export default function SellerSidebar() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <aside className="w-full shrink-0 lg:w-64">
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">

        {/* HEADER */}
        <div className="bg-blue-700 px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl">
              🏪
            </div>

            <div>
              <p className="text-[10px] font-semibold text-blue-100">
                CROWNMALL
              </p>
              <h2 className="font-black">
                Seller Center
              </h2>
            </div>
          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        <div className="overflow-x-auto p-3 lg:hidden">
          <div className="flex min-w-max gap-2">
            {sellerLinks.slice(0, 4).map((link) => {
              const active = mounted && (
                link.href === "/seller"
                  ? pathname === "/seller"
                  : pathname.startsWith(link.href)
              );

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold whitespace-nowrap ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "bg-gray-50 text-gray-700"
                  }`}
                >
                  <span>{link.icon}</span>
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden p-2 lg:block">
          {sellerLinks.map((link) => {
            const active = mounted && (
              link.href === "/seller"
                ? pathname === "/seller"
                : pathname.startsWith(link.href)
            );

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`mb-1 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-700 hover:bg-gray-50 hover:text-blue-700"
                }`}
              >
                <span className="text-lg">{link.icon}</span>
                <span>{link.label}</span>

                {link.label === "Business Verification" && (
                  <span className="ml-auto rounded-full bg-yellow-100 px-2 py-1 text-[10px] font-black text-yellow-700">
                    SOON
                  </span>
                )}

                {link.label === "Subscription" && (
                  <span className="ml-auto rounded-full bg-purple-100 px-2 py-1 text-[10px] font-black text-purple-700">
                    SOON
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* SELLER STATUS */}
        <div className="hidden border-t border-gray-100 p-4 lg:block">
          <div className="rounded-xl bg-yellow-50 p-4">
            <div className="flex items-center gap-2">
              <span>🛡️</span>
              <p className="text-sm font-black text-gray-900">
                Seller Status
              </p>
            </div>

            <p className="mt-2 text-xs text-gray-600">
              Your business verification system will appear here.
            </p>

            <span className="mt-3 inline-flex rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-700">
              Not Verified
            </span>
          </div>
        </div>

      </div>
    </aside>
  );
}
