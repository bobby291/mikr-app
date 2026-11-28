
import type { Metadata } from "next";
import AdminLoginForm from "@/components/admin/admin-login-form";

export const metadata: Metadata = {
  title: "Admin Login | Blockchain Vault",
  description: "Secure administrator access to Blockchain Vault.",
};

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#08111f] px-4 py-12">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(41,121,255,0.12),transparent_55%)]" />

      <div className="relative z-10 w-full">
        <AdminLoginForm />
      </div>
    </main>
  );
}
