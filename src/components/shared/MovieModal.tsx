"use client";

import { useEffect, useState } from "react";
import { X, Plus, ThumbsUp, Volume2, VolumeX } from "lucide-react";
import { useModalStore } from "@/store/useModalStore";
import { MovieDetails, Video, Genre } from "@/types/tmdb";
import { fetchMovieDetails } from "@/services/tmdb";
import { cn } from "@/lib/utils";

export default function MovieModal() {
    const { isOpen, movie, closeModal } = useModalStore();
    const [trailer, setTrailer] = useState<string>("");
    const [genres, setGenres] = useState<Genre[]>([]);
    const [muted, setMuted] = useState(false);
    const [data, setData] = useState<MovieDetails | null>(null);

    useEffect(() => {
        if (!movie) return;

        async function fetchData() {
            try {
                const data = await fetchMovieDetails(movie!.id, movie!.media_type || 'movie');
                setData(data);
                if (data?.videos?.results) {
                    const index = data.videos.results.findIndex((element: Video) => element.type === "Trailer");
                    setTrailer(data.videos.results[index]?.key);
                }
                if (data?.genres) {
                    setGenres(data.genres);
                }
            } catch (error) {
                console.log("Error fetching movie details", error);
            }
        }

        fetchData();
    }, [movie]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm transition-all duration-300">
            <div className="relative w-full max-w-5xl rounded-md bg-[#181818] overflow-hidden shadow-2xl transform transition-all m-4 max-h-[95vh] overflow-y-auto scrollbar-hide">
                <button
                    onClick={closeModal}
                    className="absolute top-3 right-3 h-10 w-10 rounded-full bg-[#181818] flex items-center justify-center hover:bg-[#181818]/70 z-50 text-white"
                >
                    <X className="w-6 h-6" />
                </button>

                <div className="relative pt-[56.25%]">
                    <iframe
                        className="absolute top-0 left-0 w-full h-full"
                        src={`https://www.youtube.com/embed/${trailer}?autoplay=1&mute=${muted ? 1 : 0}&controls=0&showinfo=0&rel=0&modestbranding=1&loop=1`}
                        title="YouTube video player"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                    ></iframe>

                    <div className="absolute bottom-10 left-10 flex w-full items-center justify-between px-10">
                        <div className="flex space-x-2">
                            <button className="flex items-center gap-x-2 rounded px-8 py-2 text-xl font-bold bg-white text-black hover:bg-[#e6e6e6] transition">
                                <span className="text-black">Play</span>
                            </button>
                            <button className="flex items-center justify-center h-11 w-11 rounded-full border-2 border-[gray] bg-[#2a2a2a]/60 hover:border-white hover:bg-white/10 transition">
                                <Plus className="h-6 w-6 text-white" />
                            </button>
                            <button className="flex items-center justify-center h-11 w-11 rounded-full border-2 border-[gray] bg-[#2a2a2a]/60 hover:border-white hover:bg-white/10 transition">
                                <ThumbsUp className="h-6 w-6 text-white" />
                            </button>
                        </div>
                        <button onClick={() => setMuted(!muted)} className="flex items-center justify-center h-11 w-11 rounded-full border-2 border-[gray] bg-[#2a2a2a]/60 hover:border-white hover:bg-white/10 transition mr-20">
                            {muted ? <VolumeX className="h-6 w-6 text-white" /> : <Volume2 className="h-6 w-6 text-white" />}
                        </button>
                    </div>
                </div>

                <div className="flex flex-col space-y-6 px-12 py-8 text-white">
                    <div className="flex flex-col md:flex-row items-start justify-between space-x-0 md:space-x-12 space-y-4 md:space-y-0">
                        <div className="flex-1 space-y-4">
                            <div className="flex items-center space-x-2 text-sm">
                                <span className="text-green-400 font-semibold">{data?.vote_average ? (data.vote_average * 10).toFixed(0) : ''}% Match</span>
                                <span className="font-light">{data?.release_date || data?.first_air_date}</span>
                                <span className="border border-gray-500 px-1 text-xs rounded">HD</span>
                            </div>
                            <h3 className="text-2xl font-bold">{data?.title || data?.name}</h3>
                            <p className="text-sm font-light leading-6 text-gray-300">{data?.overview}</p>
                        </div>

                        <div className="flex flex-col space-y-3 text-sm text-gray-400 w-full md:w-1/3">
                            <div>
                                <span className="text-gray-500">Genres: </span>
                                {genres.map((genre) => genre.name).join(', ')}
                            </div>
                            <div>
                                <span className="text-gray-500">Original language: </span>
                                {data?.original_title}
                            </div>
                            <div>
                                <span className="text-gray-500">Total votes: </span>
                                {data?.vote_count}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
