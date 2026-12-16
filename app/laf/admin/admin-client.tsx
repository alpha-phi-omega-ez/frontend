"use client";

import LostItems from "@/components/laf/find-lost-item";
import { title } from "@/components/primitives";

interface LAFAdminClientProps {
    lafTypes: string[];
    lafLocations: string[];
}

export default function LAFAdminClient({
    lafTypes,
    lafLocations,
}: LAFAdminClientProps) {
    return (
        <section className="justify-center pb-4 md:pb-6 text-center mb-5">
            <div className="mb-6">
                <h1 className={title()}>Lost and Found Admin</h1>
            </div>
            <h2>Search Archived LAF</h2>
            <LostItems
                lafTypes={lafTypes}
                lafLocations={lafLocations}
                archive={true}
            />
        </section>
    );
}
