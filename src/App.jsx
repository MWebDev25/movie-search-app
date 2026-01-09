import React, { useEffect, useState } from "react";
// import MovieList from "./Movielist.jsx";
import MovieList from "./Movielist";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [activeBtn, setActivebtn] = useState("popular");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  const BASE_URL = "https://api.themoviedb.org/3";
  // const upcoming_URL = `https://api.themoviedb.org/3/movie/upcoming`;
  const TOKEN =
    "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjYThhZDE2NzY5Yzk1ZWVjYWUzYmJmZjNlMTA1NjBjMCIsIm5iZiI6MTc2Nzc3MzU0Ny43NjYsInN1YiI6IjY5NWUxNTZiM2JiN2JjNzA3OTQxNTk2NCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.40PL9P1QZVXJN-HEe4Hmwi5VqISgDDlOSDB6P9fSWPE";

  const handleFilterClick = async (filter, pageNumber = 1) => {
    if (pageNumber === 1) {
      setLoading(true);
    }

    setActivebtn(filter);
    console.log(filter, pageNumber);

    let url = "";

    if (search.trim() !== "") {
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

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    if (pageNumber === 1) {
      setMovies(data.results);
    } else {
      setMovies((prev) => [...prev, ...data.results]);
    }

    setLoading(false);
  };

  useEffect(() => {
    handleFilterClick("popular");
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
      {/* Buttons */}
      <div className="flex flex-wrap  justify-center gap-4 mb-10">
        {["popular", "top_rated", "upcoming", "action", "comedy", "drama"].map(
          (item) => (
            <button
              key={item}
              onClick={() => {
                setPage(1);
                handleFilterClick(item, 1);
              }}
              className={`px-6 py-2 rounded-full text-sm cursor-pointer transition-all
          ${
            activeBtn === item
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
      <div
        className=" grid
  grid-cols-2
  sm:grid-cols-2
  md:grid-cols-3
  lg:grid-cols-4
  gap-8"
      >
        {loading ? (
          <p className="col-span-full text-center">Loading movies...</p>
        ) : movies.length === 0 ? (
          <p className="col-span-full text-center opacity-70">
            😔 No movies found
          </p>
        ) : (
          <MovieList movies={movies} />
        )}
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
