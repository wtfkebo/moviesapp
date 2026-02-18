"use client";

import Image from "next/image";
import { Movie } from "@/types/tmdb";
import { useModalStore } from "@/store/useModalStore";

interface MovieCardProps {
    movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
    const { openModal } = useModalStore();

    return (
        <div
            className="relative h-[120px] min-w-[200px] cursor-pointer transition duration-300 ease-in-out md:h-[160px] md:min-w-[280px] hover:scale-105 hover:z-50"
            onClick={() => openModal(movie)}
        >
            <Image
                src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path || movie.poster_path}`}
                className="rounded-sm object-cover md:rounded"
                fill
                alt={movie.title || movie.name || "Movie"}
            />
        </div>
    );
}
