import type { Metadata } from "next";
import { Suspense } from "react";

import LAFClient from "@/app/laf/laf-client";
import { fetchLAFData } from "@/utils/laf";
import { title } from "@/components/primitives";

export const metadata: Metadata = {
  title: "Lost & Found",
};

async function LAFSection() {
  const [lafTypes, lafLocations] = await Promise.all([
    fetchLAFData<string[]>("/laf/types/"),
    fetchLAFData<string[]>("/laf/locations/"),
  ]);

  return <LAFClient lafTypes={lafTypes} lafLocations={lafLocations} />;
}

function LAFSectionFallback() {
  return (
    <div className="animate-pulse flex justify-center">
      <div className="h-14 w-full max-w-4xl rounded-full bg-default-200" />
    </div>
  );
}

export default function LAFPage() {
  return (
    <section className="justify-center pb-4 md:pb-6">
      <div className="text-center mb-6">
        <h1 className={title()}>Lost & Found</h1>
      </div>
      <Suspense fallback={<LAFSectionFallback />}>
        <LAFSection />
      </Suspense>
    </section>
  );
}
