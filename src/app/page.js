"use client";
import React, { useEffect, useState } from "react";
import Card from "./components/Card";
import Hero from "./components/Hero";
import Link from "next/link";

const MoviesData = () => {
  const [query, setQuery] = useState("");
  const [allData, setAllData] = useState([]);
  const [value, setValue] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [heroMovie, setHeroMovie] = useState(null);

  // WARNING: Yeh key live project mein .env file mein honi chahiye!
  const API_ACCESS_TOKEN =
    "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmODFkMGFlNTIxMzIxOTdjOWZiZWYxYTYxZWNlOWM1YiIsIm5iZiI6MTc2MzY1NDIyMC4zMjE5OTk4LCJzdWIiOiI2OTFmM2E0Y2RjMWE5NDZlZGM1ZDVjNzIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.8pGUu3R6ltEKOTjMwC-Vj11kWyigktShJ2jFvrLH6oE";

  async function getTrending() {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/trending/movie/day?page=${page}`,
        {
          headers: {
            Authorization: `Bearer ${API_ACCESS_TOKEN}`,
            accept: "application/json",
          },
        }
      );
      const data = await res.json();
      setTotalPages(data.total_pages || 1);
      const results = Array.isArray(data.results) ? data.results : [];

      if (page === 1) {
        setAllData(results);
        // Set the first movie as the Hero movie if not searching
        if (results.length > 0 && !isSearching) {
          setHeroMovie(results[0]);
        }
      } else {
        setAllData((prev) => [...prev, ...results]);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  }

  async function getMovies() {
    if (query.trim() === "") return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${query}&page=${page}&include_adult=false`,
        {
          headers: {
            Authorization: `Bearer ${API_ACCESS_TOKEN}`,
            accept: "application/json",
          },
        }
      );
      const data = await res.json();
      setTotalPages(data.total_pages || 1);

      const results = Array.isArray(data.results) ? data.results : [];
      const filtered = results.filter(
        (item) => item && item.adult === false && item.poster_path
      );

      if (page === 1) {
        setAllData(filtered);
      } else {
        setAllData((prev) => [...prev, ...filtered]);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  }

  const handleSearch = () => {
    if (value.trim() === "") return;
    setAllData([]);
    setPage(1);
    setQuery(value);
    setIsSearching(true);
    setHeroMovie(null); // Hide hero when searching
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const handleNext = () => {
    if (page < totalPages) setPage(page + 1);
  };

  useEffect(() => {
    if (query.trim() !== "") {
      getMovies();
    } else {
      getTrending();
    }
  }, [query, page]);

  useEffect(() => {
    if (value === "" && isSearching) {
      setQuery("");
      setIsSearching(false);
      setPage(1);
      setAllData([]);
    }
  }, [value]);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans flex flex-col justify-between">

      {/* --- Glassmorphism Header --- */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isSearching || page > 1 ? 'bg-[#0f172a]/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" onClick={() => {
            setQuery("");
            setValue("");
            setIsSearching(false);
            setPage(1);
          }} className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-yellow-500 rounded-full blur opacity-20 group-hover:opacity-50 transition-opacity"></div>
              <img
                src="/edited-photo.png"
                alt="Logo"
                className="relative w-10 h-10 md:w-12 md:h-12 object-cover rounded-full border-2 border-yellow-500 shadow-lg"
              />
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 tracking-wider uppercase drop-shadow-sm">
              Movie Hub
            </h1>
          </Link>

          <div className="relative w-full max-w-md group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full blur opacity-30 group-hover:opacity-70 transition duration-300"></div>
            <div className="relative flex shadow-2xl">
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full bg-[#1e293b]/90 backdrop-blur-sm text-white rounded-l-full px-6 py-3 text-base outline-none placeholder-gray-400 border border-transparent focus:border-yellow-500/50 transition-all"
                type="text"
                placeholder="Search movies..."
              />
              <button
                onClick={handleSearch}
                className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white font-bold px-6 py-3 rounded-r-full hover:brightness-110 transition-all active:scale-95 flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* --- Main Content --- */}
      <main className="flex-grow">
        {/* Hero Section (Only show on home page when not searching) */}
        {!isSearching && heroMovie && (
          <Hero movie={heroMovie} />
        )}

        {/* Spacer for fixed header if no hero */}
        {(isSearching || !heroMovie) && <div className="h-24 md:h-32"></div>}

        <div className="container mx-auto px-6 py-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-8 w-1.5 bg-gradient-to-b from-yellow-400 to-orange-500 rounded-full"></div>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              {isSearching && query ? `Results for "${query}"` : "Trending Now"}
            </h2>
          </div>

          <Card movies={allData} />

          {loading && (
            <div className="flex justify-center mt-20 mb-10">
              <div className="relative w-16 h-16">
                <div className="absolute top-0 left-0 w-full h-full border-4 border-yellow-500/20 rounded-full"></div>
                <div className="absolute top-0 left-0 w-full h-full border-4 border-yellow-500 rounded-full animate-spin border-t-transparent shadow-[0_0_15px_rgba(234,179,8,0.5)]"></div>
              </div>
            </div>
          )}

          {!loading && allData.length > 0 && (
            <div className="w-full flex justify-center mt-16 pb-8">
              <button
                className="group relative px-8 py-4 rounded-full bg-[#1e293b] border border-white/10 text-white font-bold overflow-hidden transition-all hover:border-yellow-500/50 hover:shadow-[0_0_20px_rgba(234,179,8,0.2)] active:scale-95"
                onClick={handleNext}
                disabled={page >= totalPages}
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <span className="relative flex items-center gap-2">
                  {page >= totalPages ? "End of Results" : `Load More Movies`}
                  {page < totalPages && <span className="text-xs text-gray-400 font-normal">({page}/{totalPages})</span>}
                </span>
              </button>
            </div>
          )}
        </div>
      </main>

      {/* 🌟 Footer */}
      <footer className="w-full bg-[#020617] border-t border-white/5 py-12 mt-auto">
        <div className="container mx-auto px-6 text-center">
          <div className="flex justify-center items-center gap-3 mb-6">
            <img src="/edited-photo.png" alt="Logo" className="w-8 h-8 rounded-full border border-yellow-500/50" />
            <span className="text-xl font-bold text-gray-200 tracking-wider uppercase">Movie Hub</span>
          </div>

          <p className="text-gray-400 text-base mb-6 max-w-md mx-auto leading-relaxed">
            Your ultimate destination for discovering the latest and greatest movies.
            Built with passion and modern web technologies.
          </p>

          <div className="flex justify-center gap-6 mb-8">
            <a href="#" className="text-gray-500 hover:text-yellow-500 transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg></a>
            <a href="#" className="text-gray-500 hover:text-yellow-500 transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg></a>
            <a href="mailto:zxtalk2@gmail.com" className="text-gray-500 hover:text-yellow-500 transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg></a>
          </div>

          <p className="text-gray-600 text-sm">
            Made with <span className="text-red-500 animate-pulse">❤️</span> by <span className="text-yellow-500 font-bold">ZX</span>
          </p>
          <p className="text-xs text-gray-700 mt-2">
            © {new Date().getFullYear()} Movie Hub. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
};

export default MoviesData;