
import React from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';
import { Event, EventStatus } from '../types';

interface EventListProps {
  events: Event[];
  onSelectEvent: (id: string) => void;
}

const EventList: React.FC<EventListProps> = ({ events, onSelectEvent }) => {
  return (
    <div className="space-y-8">
      <div className="bg-indigo-600 rounded-2xl p-8 md:p-12 text-white overflow-hidden relative">
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">探索最精彩的活動</h1>
          <p className="text-indigo-100 text-lg md:text-xl max-w-2xl">
            從技術研討會到品味生活節，找尋您的下一段難忘旅程。
          </p>
        </div>
        <div className="absolute top-0 right-0 -mr-16 -mt-16 bg-white/10 w-64 h-64 rounded-full blur-3xl"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => {
          const isFull = event.currentBookings >= event.capacity;
          const remaining = event.capacity - event.currentBookings;

          return (
            <div 
              key={event.id} 
              className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer group flex flex-col"
              onClick={() => onSelectEvent(event.id)}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={event.imageUrl} 
                  alt={event.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  {isFull ? (
                    <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      已額滿
                    </span>
                  ) : (
                    <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      報名中
                    </span>
                  )}
                </div>
              </div>
              
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-3 line-clamp-1 group-hover:text-indigo-600 transition">
                  {event.title}
                </h3>
                
                <div className="space-y-2 text-slate-500 text-sm mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-indigo-500" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-indigo-500" />
                    <span className="line-clamp-1">{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-indigo-500" />
                    <span>剩餘名額：{remaining} / {event.capacity}</span>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-lg font-bold text-indigo-600">
                    NT$ {Math.min(...event.tickets.map(t => t.price))}+
                  </span>
                  <button className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-600 hover:text-white transition">
                    詳情與報名
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {events.length === 0 && (
        <div className="py-20 text-center text-slate-400">
          目前沒有公開的活動。
        </div>
      )}
    </div>
  );
};

export default EventList;
