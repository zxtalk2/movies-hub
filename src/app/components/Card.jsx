import React from 'react';
import Link from 'next/link';

const Card = ({ movies }) => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">

        {movies.length > 0 ? (
          movies.map((item, idx) => {
            const ratingColor = item.vote_average >= 7 ? 'text-green-400' : item.vote_average >= 5 ? 'text-yellow-400' : 'text-red-400';

            return (
              <div
                key={item.id || idx}
                className="group relative bg-[#1e293b] rounded-xl overflow-hidden shadow-xl border border-white/5 hover:border-yellow-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-500/10"
              >
                {/* Poster Image */}
                <div className="relative aspect-[2/3] w-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : "https://via.placeholder.com/500x750?text=No+Image"}
                    alt={`Poster for ${item.title}`}
                  />

                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <p className="text-sm text-gray-200 line-clamp-3 leading-relaxed mb-4 font-medium drop-shadow-md">
                      {item.overview || "No overview available."}
                    </p>

                    <Link
                      href={`/movie/${item.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                    >
                      <button className="w-full bg-yellow-500 text-black text-sm font-bold py-3 px-4 rounded-lg hover:bg-yellow-400 transition-colors shadow-lg hover:shadow-yellow-500/30 active:scale-95">
                        View Details
                      </button>
                    </Link>
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg z-10">
                    <span className="text-yellow-400 text-xs">★</span>
                    <span className={`text-sm font-bold ${ratingColor}`}>
                      {item.vote_average ? item.vote_average.toFixed(1) : "N/A"}
                    </span>
                  </div>
                </div>

                {/* Content Below Poster */}
                <div className="p-5 bg-[#1e293b] border-t border-white/5 relative z-20">
                  <h2 className="text-white font-bold text-lg truncate group-hover:text-yellow-500 transition-colors duration-300" title={item.title}>
                    {item.title}
                  </h2>
                  <div className="flex justify-between items-center mt-3 text-gray-400 text-sm font-medium">
                    <span className='flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-md'>
                      📅 {item.release_date ? item.release_date.split('-')[0] : "N/A"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full text-center py-20">
            <p className="text-gray-400 text-xl">No movies found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;