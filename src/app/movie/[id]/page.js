"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation"; 

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);

  // WARNING: Yeh key live project mein .env file mein honi chahiye!
  const API_ACCESS_TOKEN =
    "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmODFkMGFlNTIxMzIxOTdjOWZiZWYxYTYxZWNlOWM1YiIsIm5iZiI6MTc2MzY1NDIyMC4zMjE5OTk4LCJzdWIiOiI2OTFmM2E0Y2RjMWE5NDZlZGM1ZDVjNzIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.8pGUu3R6ltEKOTjMwC-Vj11kWyigktShJ2jFvrLH6oE";

  useEffect(() => {
    async function fetchDetails() {
      try {
        // Fetch Details, Credits, and Videos in one call
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?append_to_response=credits,videos`,
          {
            headers: {
              Authorization: `Bearer ${API_ACCESS_TOKEN}`,
              accept: "application/json",
            },
          }
        );
        const data = await res.json();
        
        setMovie(data);
        setCast(data.credits?.cast?.slice(0, 10) || []); // Top 10 actors
        
        // Find Official YouTube Trailer
        const officialTrailer = data.videos?.results?.find(
          (vid) => vid.type === "Trailer" && vid.site === "YouTube"
        );
        setTrailer(officialTrailer);
        
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#0f172a]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-yellow-500"></div>
      </div>
    );
  }

  if (!movie || movie.success === false) return <div className="text-white text-center mt-20">Movie not found</div>;

  return (
    <div className="min-h-screen bg-[#111827] text-white font-sans">
      
      {/* --- Hero Section with Backdrop --- */}
      <div 
        className="relative w-full h-[50vh] md:h-[70vh] bg-cover bg-center"
        style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})` }}
      >
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/60 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 container mx-auto flex flex-col md:flex-row gap-8 items-end">
            
            {/* Poster */}
            <img 
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                alt={movie.title}
                className="w-40 md:w-64 rounded-xl shadow-2xl border-4 border-white/10 hidden md:block"
            />

            {/* Title & Info */}
            <div className="mb-4 w-full">
                <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-2">
                    {movie.title} 
                    <span className="text-gray-400 text-2xl md:text-4xl font-normal ml-3">
                        ({movie.release_date?.split("-")[0]})
                    </span>
                </h1>
                
                <div className="flex flex-wrap gap-3 items-center text-sm md:text-base text-gray-300 mb-4">
                    <span className="border border-yellow-500 text-yellow-500 px-2 py-0.5 rounded">
                         {movie.runtime} min
                    </span>
                    <span>•</span>
                    {movie.genres?.map((g) => g.name).join(", ")}
                    <span>•</span>
                    <span className="text-green-400 font-bold">⭐ {movie.vote_average?.toFixed(1)} Rating</span>
                </div>

                <p className="text-lg text-gray-200 max-w-3xl leading-relaxed line-clamp-3 md:line-clamp-none">
                    {movie.overview}
                </p>
                 
                {/* Buttons */}
                <div className="flex gap-4 mt-6">
                    <Link href="/">
                        <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-full font-semibold transition">
                            ⬅ Back to Home
                        </button>
                    </Link>
                    {trailer && (
                         <a href={`https://www.youtube.com/watch?v=${trailer.key}`} target="_blank" rel="noreferrer">
                             <button className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-full font-semibold transition flex items-center gap-2 shadow-lg shadow-red-600/30">
                                 ▶ Watch Trailer
                             </button>
                         </a>
                    )}
                </div>
            </div>
        </div>
      </div>

      {/* --- Content Section --- */}
      <div className="container mx-auto px-6 py-12">
        
        {/* Cast Section */}
        <h2 className="text-2xl font-bold border-l-4 border-yellow-500 pl-4 mb-6">Top Cast</h2>
        <div className="flex overflow-x-auto gap-4 pb-6 scrollbar-hide">
            {cast.length > 0 ? cast.map((actor) => (
                <div key={actor.id} className="min-w-[120px] md:min-w-[140px] bg-gray-800 rounded-lg p-2 text-center shadow-md">
                    <img 
                        src={actor.profile_path ? `https://image.tmdb.org/t/p/w200${actor.profile_path}` : "https://via.placeholder.com/150"} 
                        className="w-full h-32 object-cover rounded-md mb-2"
                        alt={actor.name}
                    />
                    <h3 className="font-bold text-sm truncate">{actor.name}</h3>
                    <p className="text-xs text-gray-400 truncate">{actor.character}</p>
                </div>
            )) : <p>No cast information available.</p>}
        </div>

        {/* Trailer Embed (Optional) */}
        {trailer && (
            <div className="mt-12">
                <h2 className="text-2xl font-bold border-l-4 border-yellow-500 pl-4 mb-6">Official Trailer</h2>
                <div className="w-full max-w-4xl mx-auto aspect-video rounded-xl overflow-hidden shadow-2xl border border-gray-700">
                    <iframe
                        className="w-full h-full"
                        src={`https://www.youtube.com/embed/${trailer.key}`}
                        title="YouTube video player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default MovieDetails;