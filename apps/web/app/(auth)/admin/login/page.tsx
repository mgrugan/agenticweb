import type { Metadata } from "next";
import { adminCreds } from "@/lib/admin-session";
import { LoginForm } from "./login-form";
import "../../../app/consumer.css";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function AdminLogin() {
  return <LoginForm locked={!adminCreds()} />;
}
