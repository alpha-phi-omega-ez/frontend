import type { Metadata } from "next";
import { Suspense } from "react";

import LAFAdminClient from "@/app/laf/admin/admin-client";

export const metadata: Metadata = {
    title: "Lost and Found Admin",
};

export default function LAFAdminPage() {
    return (
        <Suspense>
            <LAFAdminClient />
        </Suspense>
    );
}
