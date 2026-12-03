import { ArrowRight } from 'lucide-react';
import { ROOMS, RoomItem } from '../data/furnitureData';

interface ShopByRoomProps {
  onSelectRoom: (room: RoomItem['name']) => void;
}

export default function ShopByRoom({ onSelectRoom }: ShopByRoomProps) {
  return (
    <section id="rooms" className="py-24 sm:py-32 bg-[#F3EFEA]/80 border-y border-[#222120]/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#A38A6D] block mb-2">
              Spatial Environments
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#222120] font-normal tracking-tight">
              Shop by Room
            </h2>
          </div>
          <p className="text-sm text-[#222120]/70 max-w-md font-light leading-relaxed">
            Curated interior environments envisioned as unified architectural compositions.
          </p>
        </div>

        {/* 4 Room Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ROOMS.map((room) => (
            <div
              key={room.id}
              onClick={() => onSelectRoom(room.name as RoomItem['name'])}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectRoom(room.name as RoomItem['name']);
                }
              }}
              className="group relative h-[380px] sm:h-[440px] overflow-hidden bg-[#E8E2D8] cursor-pointer text-left focus:outline-none focus:ring-1 focus:ring-[#A38A6D]"
            >
              {/* Image with gentle zoom on hover */}
              <img
                src={room.image}
                alt={room.name}
                className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-108"
                referrerPolicy="no-referrer"
              />

              {/* Soft overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#151312]/80 via-[#151312]/30 to-transparent transition-opacity duration-300 group-hover:from-[#151312]/90" />

              {/* Bottom Card Content with subtle movement */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end text-white transform transition-transform duration-300 group-hover:-translate-y-1">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#E8E2D8]/80 mb-1 font-light">
                  Environment
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-wide">
                    {room.name}
                  </h3>
                  <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-white group-hover:bg-white group-hover:text-[#151312] transition-all">
                    <ArrowRight className="w-4 h-4 stroke-[1.5] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
                <p className="text-xs text-white/70 font-light mt-2 line-clamp-2 max-h-0 opacity-0 group-hover:max-h-16 group-hover:opacity-100 transition-all duration-300">
                  {room.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
