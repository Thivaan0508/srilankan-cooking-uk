"use client";

import { signOut } from "next-auth/react";

export default function AdminLogout() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/admin/login" })}
      className="rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100"
    >
      Logout
    </button>
  );
}