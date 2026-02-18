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

export default async function Home() {
  const [
    trending,
    topRated,
    action,
    comedy,
    horror,
    romance,
    documentaries,
  ] = await Promise.all([
    fetchTrending(),
    fetchTopRated(),
    fetchActionMovies(),
    fetchComedyMovies(),
    fetchHorrorMovies(),
    fetchRomanceMovies(),
    fetchDocumentaries(),
  ]);

  return (
    <main className="relative min-h-screen bg-black lg:h-[140vh] overflow-x-hidden">
      <HeroBanner />
      <div className="pb-40 space-y-8 md:space-y-16 -mt-32 relative z-10 pl-4 md:pl-8">
        <MovieRow title="Trending Now" movies={trending} />
        <MovieRow title="Top Rated" movies={topRated} />
        <MovieRow title="Action Thrillers" movies={action} />
        <MovieRow title="Comedies" movies={comedy} />
        <MovieRow title="Scary Movies" movies={horror} />
        <MovieRow title="Romance Movies" movies={romance} />
        <MovieRow title="Documentaries" movies={documentaries} />
      </div>
    </main>
  );
}
