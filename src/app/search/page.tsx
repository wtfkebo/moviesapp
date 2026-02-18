"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, useRef, useCallback, Suspense } from "react";
import { searchMovies } from "@/services/tmdb";
import MovieCard from "@/components/shared/MovieCard";
import { Movie } from "@/types/tmdb";
import { Loader2 } from "lucide-react";

function SearchContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get("q");
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const observer = useRef<IntersectionObserver | null>(null);

    const lastMovieElementRef = useCallback((node: HTMLDivElement) => {
        if (loading) return;
        if (observer.current) observer.current.disconnect();
        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore) {
                setPage(prevPage => prevPage + 1);
            }
        });
        if (node) observer.current.observe(node);
    }, [loading, hasMore]);

    // Initial search when query changes
    useEffect(() => {
        setMovies([]);
        setPage(1);
    }, [query]);

    // Fetch movies when page or query changes
    useEffect(() => {
        if (!query) return;

        const fetchMovies = async () => {
            setLoading(true);
            try {
                const results = await searchMovies(query, page);

                setMovies(prev => page === 1 ? results : [...prev, ...results]);
                setHasMore(results.length > 0);
            } catch (error) {
                console.error("Search error", error);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, [query, page]);

    return (
        <div className="pt-32 px-4 md:px-16 min-h-screen bg-black text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-400">
                Results for: <span className="text-white">"{query}"</span>
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-8">
                {movies.map((movie, index) => {
                    if (movies.length === index + 1) {
                        return <div ref={lastMovieElementRef} key={movie.id}><MovieCard movie={movie} /></div>
                    } else {
                        return <div key={movie.id}><MovieCard movie={movie} /></div>
                    }
                })}
            </div>

            {loading && (
                <div className="flex justify-center items-center py-10">
                    <Loader2 className="w-10 h-10 animate-spin text-red-600" />
                </div>
            )}

            {!loading && movies.length === 0 && (
                <div className="text-center text-gray-500 py-20">
                    No results found.
                </div>
            )}
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="flex justify-center items-center min-h-screen bg-black text-white"><Loader2 className="w-10 h-10 animate-spin text-red-600" /></div>}>
            <SearchContent />
        </Suspense>
    );
}
