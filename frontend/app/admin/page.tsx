import AdminShell from "@/components/admin/AdminShell";

export const metadata = {
  title: "Admin — Peace Anchor Network",
  description: "PAN Content Management System",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminShell />;
}