"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Bell, User } from "lucide-react";
import { cn } from "@/lib/utils";

export default function NavBar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/search?q=${searchQuery}`);
            // Don't close immediately to allow typing, but maybe acceptable
        }
    };

    return (
        <header
            className={cn(
                "fixed top-0 z-50 w-full transition-all duration-300 ease-in-out px-4 md:px-16 py-4",
                isScrolled ? "bg-black/90 backdrop-blur-sm" : "bg-gradient-to-b from-black/80 to-transparent"
            )}
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-10">
                    <Link href="/">
                        <h1 className="text-red-600 text-2xl md:text-3xl font-bold uppercase tracking-tighter cursor-pointer">
                            CHILLFLIX
                        </h1>
                    </Link>
                    <ul className="hidden md:flex gap-6 text-sm text-gray-300 font-medium">
                        <Link href="/"><li className="hover:text-white cursor-pointer transition">Home</li></Link>
                        <li className="hover:text-white cursor-pointer transition">TV Shows</li>
                        <li className="hover:text-white cursor-pointer transition">Movies</li>
                        <li className="hover:text-white cursor-pointer transition">New & Popular</li>
                        <li className="hover:text-white cursor-pointer transition">My List</li>
                    </ul>
                </div>

                <div className="flex items-center gap-6 text-white">
                    <form onSubmit={handleSearch} className="flex items-center">
                        <div className={cn(
                            "flex items-center border border-white bg-black/50 transition-all duration-300 ease-in-out overflow-hidden",
                            showSearch ? "w-64 px-2 py-1 opacity-100" : "w-0 opacity-0 border-0"
                        )}>
                            <Search className="w-5 h-5 mr-2" />
                            <input
                                type="text"
                                placeholder="Titles, people, genres"
                                className="bg-transparent border-none outline-none text-sm text-white w-full placeholder-gray-400"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onBlur={() => !searchQuery && setShowSearch(false)}
                            />
                        </div>
                        <Search
                            className={cn("w-5 h-5 cursor-pointer hover:text-gray-300 transition", showSearch && "hidden")}
                            onClick={() => setShowSearch(true)}
                        />
                    </form>

                    <Bell className="w-5 h-5 cursor-pointer hover:text-gray-300 transition" />
                    <div className="flex items-center gap-2 cursor-pointer group">
                        <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center overflow-hidden">
                            <User className="w-5 h-5" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
