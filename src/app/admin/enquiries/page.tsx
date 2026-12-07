import type { Metadata } from "next";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminConfigured, isAdmin } from "@/lib/admin";
import { listEnquiries } from "@/lib/enquiries";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Enquiries · Meridian",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function EnquiriesPage() {
  if (!adminConfigured()) {
    return <Shell><p className="muted">Admin is not configured. Set ADMIN_PASSWORD.</p></Shell>;
  }

  const jar = await cookies();
  if (!isAdmin(jar.get(ADMIN_COOKIE)?.value)) {
    return <Shell><LoginForm /></Shell>;
  }

  const rows = await listEnquiries();
  return (
    <Shell>
      <h1 className="admin-h">Enquiries</h1>
      <p className="muted">{rows.length} shown, newest first.</p>
      {rows.length === 0 ? <p className="muted">No enquiries yet.</p> : null}
      <div className="table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th scope="col">Received</th>
              <th scope="col">Name</th>
              <th scope="col">Business</th>
              <th scope="col">What they need</th>
              <th scope="col">Contact</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{new Date(r.created_at).toLocaleString("en-GB", { timeZone: "Africa/Lagos" })}</td>
                <td>{r.name}</td>
                <td>{r.business || "—"}</td>
                <td className="need">{r.need}</td>
                <td>{r.contact_value} <span className="muted">({r.contact_method})</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="wrap admin">
      <div className="card" style={{ margin: "48px 0" }}>{children}</div>
    </main>
  );
}
