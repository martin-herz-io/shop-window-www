"use client";

import React, { useEffect, useRef, useState } from "react";

interface MediaItem {
    type: "image" | "video";
    src: string;
    duration?: number | null;
}

interface MediaDisplayProps {
    media: MediaItem[];
    imageChangeAfter?: number; // Sekunden
}

// Wrapper-Komponente – KEINE Hooks hier
export const MediaDisplay: React.FC<MediaDisplayProps> = ({
                                                              media,
                                                              imageChangeAfter = 60,
                                                          }) => {
    if (!media || media.length === 0) {
        return null;
    }

    // Nur ein Medium: keine Rotation, keine Hooks nötig
    if (media.length === 1) {
        const item = media[0];
        return (
            <div className="w-screen h-screen flex items-center justify-center bg-black">
                {item.type === "image" && (
                    <img
                        src={item.src}
                        className="max-w-full max-h-full object-contain"
                        draggable={false}
                    />
                )}
                {item.type === "video" && (
                    <video
                        src={item.src}
                        className="max-w-full max-h-full object-contain"
                        autoPlay={true}
                        muted={true}
                        loop
                    />
                )}
            </div>
        );
    }

    // Mehrere Medien: Rotations-Komponente mit Hooks
    return (
        <RotatingMedia media={media} imageChangeAfter={imageChangeAfter} />
    );
};

// Ab hier: eigene Komponente mit Hooks
interface RotatingMediaProps {
    media: MediaItem[];
    imageChangeAfter: number;
}

const RotatingMedia: React.FC<RotatingMediaProps> = ({
                                                         media,
                                                         imageChangeAfter,
                                                     }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);

    const current = media[currentIndex];

    const clearTimer = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
    };

    const next = () => {
        clearTimer();
        setCurrentIndex((prev) => (prev + 1) % media.length);
    };

    const scheduleImageTimeout = () => {
        clearTimer();
        timeoutRef.current = setTimeout(() => {
            next();
        }, imageChangeAfter * 1000);
    };

    const handleVideoEnd = () => {
        next();
    };

    useEffect(() => {
        clearTimer();

        if (current.type === "image") {
            scheduleImageTimeout();
        }

        if (current.type === "video" && videoRef.current) {
            const v = videoRef.current;
            v.currentTime = 0;
            v.play().catch(() => {});
            v.onended = handleVideoEnd;
        }

        return clearTimer;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentIndex, current?.type, current?.src]);

    return (
        <div className="w-screen h-screen flex items-center justify-center bg-black">
            {current.type === "image" && (
                <img
                    src={current.src}
                    className="max-w-full max-h-full object-contain"
                    draggable={false}
                />
            )}

            {current.type === "video" && (
                <video
                    ref={videoRef}
                    src={current.src}
                    className="max-w-full max-h-full object-contain"
                    autoPlay={true}
                    muted={true}
                />
            )}
        </div>
    );
};
