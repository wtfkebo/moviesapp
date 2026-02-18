"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Info, Play } from "lucide-react";
import { motion } from "framer-motion";
import { Movie } from "@/types/tmdb";
import { fetchTrending } from "@/services/tmdb";
import { useModalStore } from "@/store/useModalStore";
import { Button } from "@/components/ui/button";

export default function HeroBanner() {
    const [movie, setMovie] = useState<Movie | null>(null);
    const { openModal } = useModalStore();

    useEffect(() => {
        async function getMovie() {
            const trending = await fetchTrending();
            // Select random movie
            const randomMovie = trending[Math.floor(Math.random() * trending.length)];
            setMovie(randomMovie);
        }
        getMovie();
    }, []);

    if (!movie) return <div className="h-[95vh] w-full bg-black flex items-center justify-center text-white">Loading...</div>;

    return (
        <div className="relative h-[65vh] md:h-[95vh] w-full pb-10">
            <div className="absolute top-0 left-0 w-full h-full -z-10">
                {movie.backdrop_path && (
                    <Image
                        src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL}${movie.backdrop_path}`}
                        alt={movie.title || movie.name || "Hero Background"}
                        fill
                        className="object-cover"
                        priority
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col justify-end h-full px-4 md:px-16 pb-24 md:pb-48 space-y-4 md:space-y-6 max-w-2xl"
            >
                <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-lg">
                    {movie.title || movie.name}
                </h1>
                <p className="text-white/90 text-sm md:text-lg line-clamp-3 md:line-clamp-4 drop-shadow-md font-medium">
                    {movie.overview}
                </p>

                <div className="flex gap-4 pt-4">
                    <Button
                        onClick={() => openModal(movie)}
                        className="bg-white text-black hover:bg-white/90 font-bold px-6 py-6 text-xl flex items-center gap-3 rounded-[4px] transition"
                    >
                        <Play className="fill-black w-6 h-6" /> Play
                    </Button>
                    <Button
                        onClick={() => openModal(movie)}
                        variant="secondary"
                        className="bg-[rgba(109,109,110,0.7)] text-white hover:bg-[rgba(109,109,110,0.4)] font-bold px-6 py-6 text-xl flex items-center gap-3 rounded-[4px] backdrop-blur-sm transition"
                    >
                        <Info className="w-6 h-6" /> More Info
                    </Button>
                </div>
            </motion.div>
        </div>
    );
}
