import React from 'react';
import Link from 'next/link';

const Hero = ({ movie }) => {
    if (!movie) return null;

    return (
        <div className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                    alt={movie.title}
                    className="w-full h-full object-cover object-center"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/60 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/40 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center max-w-7xl">
                <div className="max-w-3xl space-y-6 animate-fade-in-up">
                    <span className="inline-block px-3 py-1 bg-yellow-500/20 border border-yellow-500/50 rounded-full text-yellow-400 text-sm font-bold tracking-wider uppercase backdrop-blur-sm">
                        🔥 Trending #1
                    </span>

                    <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight drop-shadow-2xl">
                        {movie.title}
                    </h1>

                    <div className="flex items-center gap-4 text-gray-300 text-sm md:text-base font-medium">
                        <span className="flex items-center gap-1 text-yellow-400">
                            ★ {movie.vote_average?.toFixed(1)}
                        </span>
                        <span>•</span>
                        <span>{movie.release_date?.split('-')[0]}</span>
                        <span>•</span>
                        <span className="uppercase">{movie.original_language}</span>
                    </div>

                    <p className="text-lg md:text-xl text-gray-300 line-clamp-3 leading-relaxed max-w-2xl drop-shadow-md">
                        {movie.overview}
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <Link href={`/movie/${movie.id}`} className="group">
                            <button className="flex items-center gap-3 bg-yellow-500 text-black px-8 py-4 rounded-full font-bold text-lg transition-all hover:bg-yellow-400 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:shadow-[0_0_30px_rgba(234,179,8,0.5)]">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                    <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
                                </svg>
                                Watch Trailer
                            </button>
                        </Link>


                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
