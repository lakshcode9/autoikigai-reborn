import type { Metadata } from "next";
import { ManageBooking } from "@/components/booking/ManageBooking";

export const metadata: Metadata = {
  title: "Manage your call",
  robots: { index: false, follow: false },
};

export default function ManagePage() {
  return (
    <section className="section" style={{ borderBottom: "none", minHeight: "calc(100vh - 120px)" }}>
      <h1 className="mb-8 text-center text-[clamp(1.75rem,4vw,2.5rem)] tracking-[-0.03em]">Manage your call</h1>
      <ManageBooking />
    </section>
  );
}
