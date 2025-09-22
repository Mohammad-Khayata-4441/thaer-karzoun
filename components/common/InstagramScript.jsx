"use client";
import Script from "next/script";
import { useEffect } from "react";

export default function InstagramScript() {
    useEffect(() => {
        // Process Instagram embeds when component mounts
        if (typeof window !== 'undefined' && window.instgrm) {
            window.instgrm.Embeds.process();
        }
    }, []);

    return (
        <Script
            src="https://www.instagram.com/embed.js"
            strategy="afterInteractive"
            async
            defer
            onLoad={() => {
                if (window.instgrm) {
                    window.instgrm.Embeds.process();
                }
            }}
        />
    );
}
