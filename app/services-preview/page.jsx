"use client";

// Temporary preview of the hidden /services page. /services redirects to the
// homepage section; this route lets us look at the real page meanwhile.
// Delete this folder when /services goes live.
import ZeniaShell from "@/zenia/ZeniaShell";
import ServicesPage from "@/zenia/components/ServicesPage";

export default function ZeniaServicesPreview() {
  return (
    <ZeniaShell dark>
      <ServicesPage />
    </ZeniaShell>
  );
}
