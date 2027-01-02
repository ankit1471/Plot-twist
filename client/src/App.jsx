import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const TMDB_IMG = "https://image.tmdb.org/t/p/w500";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/api/movies/trending`);
        setMovies(data.results || []);
      } catch (err) {
        setError(
          err.response?.data?.error || "Could not load trending movies."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTrending();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Plot Twist</h1>
          <p className="text-zinc-400 mt-1">Trending movies this week</p>
        </header>

        {loading && <p className="text-zinc-400">Loading movies...</p>}

        {error && (
          <p className="text-red-400 bg-red-950/40 border border-red-900 rounded-lg px-4 py-3">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {movies.map((movie) => (
              <div
                key={movie.id}
                className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-zinc-600 transition"
              >
                {movie.poster_path ? (
                  <img
                    src={`${TMDB_IMG}${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full aspect-[2/3] object-cover"
                  />
                ) : (
                  <div className="w-full aspect-[2/3] bg-zinc-800 flex items-center justify-center text-zinc-500 text-sm">
                    No poster
                  </div>
                )}

                <div className="p-3">
                  <h2 className="font-medium text-sm truncate" title={movie.title}>
                    {movie.title}
                  </h2>
                  <div className="flex items-center justify-between text-xs text-zinc-400 mt-1">
                    <span>{movie.release_date?.slice(0, 4) || "—"}</span>
                    <span>★ {movie.vote_average?.toFixed(1) || "N/A"}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;