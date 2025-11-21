"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export function AutoReloadOnChange() {
    const router = useRouter();
    const lastVersion = useRef<number | null>(null);

    useEffect(() => {
        let active = true;

        const check = async () => {
            try {
                const res = await fetch("/api/version", { cache: "no-store" });
                if (!res.ok) return;

                const data = await res.json();
                const current = data.version as number;

                if (lastVersion.current === null) {
                    lastVersion.current = current;
                    return;
                }

                if (current !== lastVersion.current) {
                    console.log("Change detected – refreshing page");
                    // Option A (sauber mit App Router):
                    router.refresh();
                    // Option B (hart, aber robust im Kiosk):
                    // window.location.reload();
                }
            } catch (err) {
                console.error("Version check failed", err);
            }
        };

        const interval = setInterval(() => {
            if (!active) return;
            void check();
        }, 1000); // alle 5s prüfen

        return () => {
            active = false;
            clearInterval(interval);
        };
    }, [router]);

    return null;
}
