"use client";

import LostItems from "@/components/laf/find-lost-item";
import { fetchLAFData } from "@/utils/laf";
import { title } from "@/components/primitives";

export default async function LAFAdminClient() {
    const [lafTypes, lafLocations] = await Promise.all([
        fetchLAFData<string[]>("/laf/types/"),
        fetchLAFData<string[]>("/laf/locations/"),
    ]);

    return (
        <>
            <section className="justify-center pb-4 md:pb-6 text-center mb-5">
                <div className="mb-6">
                    <h1 className={title()}>Lost and Found Admin</h1>
                </div>
                <h2>Search Archived LAF</h2>
                <LostItems
                    lafTypes={lafTypes}
                    lafLocations={lafLocations}
                    view={null}
                    setSwitchToLostReport={null}
                    setView={null}
                    archive={true}
                />
            </section>
        </>
    );
}
