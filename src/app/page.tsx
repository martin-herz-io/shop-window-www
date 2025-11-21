import Image from "next/image";
import {MediaDisplay} from "@/components/MediaDisplay";
import React from "react";

export const dynamic = "force-dynamic";

const getSettings = async () => {
    const res = await fetch("http://192.168.178.73:1337/api/setting", {
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Failed to fetch settings");
    }

    return (await res.json()).data;
}

const getContent = async () => {
    const res = await fetch("http://192.168.178.73:1337/api/contents?populate=*&pagination[pageSize]=100", {
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Failed to fetch settings");
    }

    return (await res.json()).data;
}

export default async function Home() {

    const settings = await getSettings();
    const contents = await getContent();

    // Strapi Medien in usable media[] transformieren
    const mediaItems = contents
        .filter((c) => c.media && c.media.url) // nur Items mit Medien
        .map((c) => {
            const isVideo = c.media.mime?.startsWith("video");
            return {
                type: isVideo ? "video" : "image",
                src: "http://192.168.178.73:1337" + c.media.url,
                duration: c.media.duration ?? null, // optional, falls später mal Meta kommt
            };
        });

    return (
        <div className={`w-screen h-screen overflow-hidden ${settings.mirroredDisplay ? 'mirrored-display' : ''}`}>
            {mediaItems.length > 0 ? (
                <MediaDisplay media={mediaItems} imageChangeAfter={settings.imageChangeAfter} />
            ) : (
                <div className={"relative h-screen flex items-center justify-center"}>
                    <div className={"absolute top-0 left-0 bg-[#FF0078] size-20 flex justify-end items-end"}>
                        <div className={"bg-black size-16"}/>
                    </div>
                    <div className={"absolute top-0 right-0 bg-[#FF0078] size-20 flex justify-start items-end"}>
                        <div className={"bg-black size-16"}/>
                    </div>
                    <div className={"absolute bottom-0 right-0 bg-[#FF0078] size-20 flex justify-start items-start"}>
                        <div className={"bg-black size-16"}/>
                    </div>
                    <div className={"absolute bottom-0 left-0 bg-[#FF0078] size-20 flex justify-end items-start"}>
                        <div className={"bg-black size-16"}/>
                    </div>

                    <div className={"relative w-full h-full flex flex-col items-center justify-between py-48"}>
                        <div className={"space-y-4"}>
                            <p className={"text-8xl text-center font-bold text-[#FF0078]"}>
                                Schaufenster Display
                            </p>
                            <p className={"text-4xl text-center font-bold text-[#FF0078]"}>
                                Prototyp 25/11/V1.0B
                            </p>
                        </div>


                        <div className={"bg-[#FF0078] size-36 grid grid-cols-2 gap-4"}>
                            <div className={"bg-black size-16"}/>
                            <div className={"bg-black size-16"}/>
                            <div className={"bg-black size-16"}/>
                            <div className={"bg-black size-16"}/>
                        </div>

                        <div className={"space-y-4"}>
                            <p className={"text-4xl text-center font-bold text-[#FF0078]"}>
                                System designt und entwickelt von:
                            </p>

                            <p className={"text-4xl text-center font-bold text-[#FF0078]"}>
                                martin-herz.io
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
