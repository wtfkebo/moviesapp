import HeroBanner from "@/components/shared/HeroBanner";
import MovieRow from "@/components/shared/MovieRow";
import {
  fetchTrending,
  fetchTopRated,
  fetchActionMovies,
  fetchComedyMovies,
  fetchHorrorMovies,
  fetchRomanceMovies,
  fetchDocumentaries,
} from "@/services/tmdb";

export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black lg:h-[140vh] overflow-x-hidden">
      <HeroBanner />
      <div className="pb-40 space-y-8 md:space-y-16 -mt-32 relative z-10 pl-4 md:pl-8">
        <MovieRow title="Trending Now" fetcher={fetchTrending} />
        <MovieRow title="Top Rated" fetcher={fetchTopRated} />
        <MovieRow title="Action Thrillers" fetcher={fetchActionMovies} />
        <MovieRow title="Comedies" fetcher={fetchComedyMovies} />
        <MovieRow title="Scary Movies" fetcher={fetchHorrorMovies} />
        <MovieRow title="Romance Movies" fetcher={fetchRomanceMovies} />
        <MovieRow title="Documentaries" fetcher={fetchDocumentaries} />
      </div>
    </main>
  );
}
