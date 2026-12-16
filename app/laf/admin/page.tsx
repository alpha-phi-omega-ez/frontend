import type { Metadata } from "next";
import { Suspense } from "react";

import LAFAdminClient from "@/app/laf/admin/admin-client";
import { fetchLAFData } from "@/utils/laf";

export const metadata: Metadata = {
    title: "Lost and Found Admin",
};

async function LAFAdminSection() {
    const [lafTypes, lafLocations] = await Promise.all([
        fetchLAFData<string[]>("/laf/types/"),
        fetchLAFData<string[]>("/laf/locations/"),
    ]);

    return (
        <LAFAdminClient lafTypes={lafTypes} lafLocations={lafLocations} />
    );
}

export default function LAFAdminPage() {
    return (
        <Suspense>
            <LAFAdminSection />
        </Suspense>
    );
}
