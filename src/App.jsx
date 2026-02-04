import React, { useEffect, useState } from "react";
import MovieSkeleton from "./MovieSkeleton";
import MovieList from "./Movielist";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [activeBtn, setActivebtn] = useState("popular");
  const [loading, setLoading] = useState(false); // start true to see skeleton
  const [page, setPage] = useState(1);

  const BASE_URL = "https://api.themoviedb.org/3";
  const TOKEN = import.meta.env.VITE_API_KEY;

  const handleFilterClick = async (
    filter,
    pageNumber = 1,
    useSearch = false
  ) => {
    if (pageNumber === 1) setLoading(true);

    setActivebtn(filter);

    let url = "";

    if (useSearch) {
      url = `${BASE_URL}/search/movie?query=${search}&page=${pageNumber}`;
    } else if (filter === "popular") {
      url = `${BASE_URL}/movie/popular?page=${pageNumber}`;
    } else if (filter === "top_rated") {
      url = `${BASE_URL}/movie/top_rated?page=${pageNumber}`;
    } else if (filter === "upcoming") {
      url = `${BASE_URL}/movie/upcoming?page=${pageNumber}`;
    } else if (filter === "action") {
      url = `${BASE_URL}/discover/movie?with_genres=28&page=${pageNumber}`;
    } else if (filter === "comedy") {
      url = `${BASE_URL}/discover/movie?with_genres=35&page=${pageNumber}`;
    } else if (filter === "drama") {
      url = `${BASE_URL}/discover/movie?with_genres=18&page=${pageNumber}`;
    }

    try {
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json",
        },
      });

      // simulate slow network for testing skeleton
      await new Promise((res) => setTimeout(res, 1500));

      const data = await response.json();

      if (pageNumber === 1) {
        setMovies(data.results);
      } else {
        setMovies((prev) => [...prev, ...data.results]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    handleFilterClick("popular", 1, false);
  }, []);

  // Search effect
  useEffect(() => {
    if (search.trim() !== "") {
      setPage(1);
      handleFilterClick(activeBtn, 1, true);
    }
  }, [search]);

  return (
    <div className="max-w-7xl mx-auto mt-6 px-5 text-white">
      <h1 className="text-center text-[2.8rem] font-bold bg-gradient-to-r from-[#ff8a00] to-[#e52e71] bg-clip-text text-transparent mb-2 tracking-wide">
        CineSearch
      </h1>

      <p className="text-center opacity-80 mb-6">
        Discover your next favorite movie
      </p>

      {/* Search */}
      <div className="max-w-3xl mx-auto mb-10 relative">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Search for movies by title, genre, or keyword..."
          className="w-full px-6 py-4 text-lg rounded-full bg-white/10 backdrop-blur-md text-white placeholder-white/60 shadow-lg focus:outline-none focus:bg-white/15"
        />
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {["popular", "top_rated", "upcoming", "action", "comedy", "drama"].map(
          (item) => (
            <button
              key={item}
              onClick={() => {
                setSearch("");
                setPage(1);
                handleFilterClick(item, 1, false);
              }}
              className={`px-6 py-2 rounded-full text-sm transition-all ${
                activeBtn === item && search === ""
                  ? "bg-gradient-to-r from-[#ff8a00] to-[#e52e71] font-semibold"
                  : "bg-white/10 hover:bg-white/20"
              }`}
            >
              {item.replace("_", " ").toUpperCase()}
            </button>
          )
        )}
      </div>

      {/* Movies Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading && page === 1 ? (
          <MovieSkeleton count={8} />
        ) : movies.length === 0 ? (
          <p className="col-span-full text-center opacity-70">
            😔 No movies found
          </p>
        ) : (
          <MovieList movies={movies} />
        )}

        {/* Skeleton for "Load More" */}
        {loading && page > 1 && <MovieSkeleton count={4} />}
      </div>

      {/* Load More Button */}
      {movies.length > 0 && (
        <div className="text-center mt-8">
          <button
            disabled={loading}
            onClick={() => {
              const nextPage = page + 1;
              setPage(nextPage);
              handleFilterClick(activeBtn, nextPage);
            }}
            className="px-6 py-3 rounded-full text-white text-lg
              bg-gradient-to-r from-[#ff8a00] to-[#e52e71]
              transition hover:-translate-y-1 hover:shadow-lg
              disabled:opacity-60 disabled:cursor-not-allowed mb-10"
          >
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </div>
  );
}
