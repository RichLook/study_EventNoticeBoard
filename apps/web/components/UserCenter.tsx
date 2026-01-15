
import React, { useState } from 'react';
import { Ticket, MapPin, Calendar, QrCode as QrIcon, X, Info, Download } from 'lucide-react';
import { Registration, Event } from '../types';

interface UserCenterProps {
  registrations: Registration[];
  events: Event[];
}

const UserCenter: React.FC<UserCenterProps> = ({ registrations, events }) => {
  const [selectedReg, setSelectedReg] = useState<Registration | null>(null);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">我的票券</h2>
        <p className="text-slate-500">您所有已報名的活動都在這裡。</p>
      </div>

      {registrations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {registrations.map(reg => {
            const event = events.find(e => e.id === reg.eventId);
            if (!event) return null;

            return (
              <div key={reg.id} className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
                <div className="h-32 shrink-0">
                  <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-lg line-clamp-2">{event.title}</h3>
                    {reg.isUsed && (
                      <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-1 rounded-full uppercase">
                        已核銷
                      </span>
                    )}
                  </div>
                  
                  <div className="space-y-2 text-sm text-slate-500 mb-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-indigo-500" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-indigo-500" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setSelectedReg(reg)}
                    className="mt-auto w-full flex items-center justify-center gap-2 bg-indigo-50 text-indigo-600 py-3 rounded-xl font-bold hover:bg-indigo-600 hover:text-white transition"
                  >
                    <QrIcon className="w-5 h-5" />
                    查看電子票券
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl py-20 text-center space-y-4">
          <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
            <Ticket className="w-8 h-8 text-slate-300" />
          </div>
          <p className="text-slate-500">尚無任何報名紀錄，快去探索感興趣的活動吧！</p>
        </div>
      )}

      {/* QR Code Modal */}
      {selectedReg && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={() => setSelectedReg(null)} />
          <div className="relative bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden text-center animate-in fade-in zoom-in duration-300">
            <div className="bg-indigo-600 p-6 text-white">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium text-indigo-100">電子票券</span>
                <button onClick={() => setSelectedReg(null)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              <h3 className="text-xl font-bold line-clamp-2">
                {events.find(e => e.id === selectedReg.eventId)?.title}
              </h3>
            </div>
            
            <div className="p-8">
              <div className="bg-slate-50 p-6 rounded-2xl inline-block mb-6 border border-slate-100">
                <div className="w-48 h-48 bg-white flex items-center justify-center border-4 border-slate-50 rounded-lg shadow-inner overflow-hidden">
                  {/* For real implementation, use a library like qrcode.react */}
                  <div className="relative group cursor-pointer">
                     <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${selectedReg.qrCode}`} 
                      alt="QR Code" 
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-1">訂單編號</p>
                  <p className="text-lg font-mono font-bold text-slate-700">{selectedReg.qrCode}</p>
                </div>
                
                <div className="bg-indigo-50 p-4 rounded-xl text-left border border-indigo-100">
                   <p className="text-xs text-indigo-400 font-bold mb-2 flex items-center gap-1">
                     <Info className="w-3 h-3" /> 票種明細
                   </p>
                   {Object.entries(selectedReg.ticketSelection).map(([tId, count]) => {
                     const event = events.find(e => e.id === selectedReg.eventId);
                     const t = event?.tickets.find(tk => tk.id === tId);
                     // Fix: Explicitly cast count to number to resolve 'unknown' type comparison error
                     const c = count as number;
                     return c > 0 ? (
                       <div key={tId} className="flex justify-between text-sm py-1 border-b border-indigo-100/50 last:border-0">
                         <span className="text-slate-600">{t?.name || tId}</span>
                         <span className="font-bold text-indigo-700">x {c}</span>
                       </div>
                     ) : null;
                   })}
                </div>
              </div>

              <div className="mt-8">
                <button className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition">
                  <Download className="w-5 h-5" />
                  下載電子票券
                </button>
                <p className="mt-4 text-xs text-slate-400 italic">入場時請出示此 QR Code 給工作人員掃描</p>
              </div>
            </div>
            
            {/* Perforated edge effect */}
            <div className="absolute top-1/2 left-0 -translate-x-1/2 w-8 h-8 bg-slate-900/80 rounded-full"></div>
            <div className="absolute top-1/2 right-0 translate-x-1/2 w-8 h-8 bg-slate-900/80 rounded-full"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserCenter;
