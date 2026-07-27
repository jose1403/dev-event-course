"use client";

import dynamic from "next/dynamic";

const LightRays = dynamic(
    () => import("./LightRays"),
    {
        ssr: false,
    }
);

const LightRaysClient=()=> {
    return <LightRays />;
}

export default LightRaysClient;