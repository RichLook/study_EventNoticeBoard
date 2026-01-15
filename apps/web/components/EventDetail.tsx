
import React, { useState } from 'react';
import { X, Calendar, MapPin, Users, Ticket, CheckCircle, Info, QrCode } from 'lucide-react';
import { Event, User, UserRole, TicketType } from '../types';

interface EventDetailProps {
  event: Event;
  user: User | null;
  onClose: () => void;
  onRegister: (eventId: string, ticketSelection: { [ticketId: string]: number }) => void;
  onOpenCheckIn: () => void;
}

const EventDetail: React.FC<EventDetailProps> = ({ event, user, onClose, onRegister, onOpenCheckIn }) => {
  const [selection, setSelection] = useState<{ [ticketId: string]: number }>({});
  const [showRegForm, setShowRegForm] = useState(false);

  const handleTicketChange = (ticketId: string, delta: number) => {
    setSelection(prev => {
      const current = prev[ticketId] || 0;
      const newVal = Math.max(0, current + delta);
      return { ...prev, [ticketId]: newVal };
    });
  };

  const totalAmount = event.tickets.reduce((acc, t) => acc + (selection[t.id] || 0) * t.price, 0);
  // Fix: Explicitly cast Object.values(selection) to number[] to avoid 'unknown' type error in reduce
  const totalCount = (Object.values(selection) as number[]).reduce((a, b) => a + b, 0);
  const isFull = event.currentBookings >= event.capacity;

  const handleAction = () => {
    if (!user) {
      onRegister(event.id, {}); // Will trigger auth in App.tsx
      return;
    }
    if (user.role === UserRole.MEMBER) {
      setShowRegForm(true);
    } else {
      onOpenCheckIn();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header Image */}
        <div className="relative h-64 shrink-0">
          <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white p-2 rounded-full transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Main Info */}
            <div className="flex-1 space-y-6">
              <div>
                <h2 className="text-3xl font-bold mb-4">{event.title}</h2>
                <div className="flex flex-wrap gap-4 text-slate-500">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-indigo-500" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-indigo-500" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>

              <div className="prose prose-slate max-w-none">
                <h4 className="text-lg font-semibold flex items-center gap-2">
                  <Info className="w-5 h-5 text-indigo-500" /> 活動介紹
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  {event.description}
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Ticket className="w-5 h-5 text-indigo-500" /> 票種設定
                </h4>
                <div className="space-y-3">
                  {event.tickets.map(t => (
                    <div key={t.id} className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                      <span className="font-medium">{t.name}</span>
                      <span className="text-indigo-600 font-bold">NT$ {t.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Action Card */}
            <div className="w-full md:w-80 shrink-0">
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-lg sticky top-0">
                <div className="mb-6">
                  <p className="text-sm text-slate-500 mb-1">剩餘名額</p>
                  <p className="text-2xl font-bold text-indigo-600">
                    {event.capacity - event.currentBookings} / {event.capacity}
                  </p>
                </div>

                {!showRegForm ? (
                  <button 
                    disabled={isFull && (!user || user.role === UserRole.MEMBER)}
                    onClick={handleAction}
                    className={`w-full py-4 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
                      isFull && (!user || user.role === UserRole.MEMBER)
                        ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-100'
                    }`}
                  >
                    {!user || user.role === UserRole.MEMBER 
                      ? (isFull ? '報名已額滿' : '立即報名') 
                      : (
                        <>
                          <QrCode className="w-5 h-5" />
                          進入驗票系統
                        </>
                      )
                    }
                  </button>
                ) : (
                  <div className="space-y-4">
                    <h4 className="font-bold border-b pb-2">選擇票數</h4>
                    {event.tickets.map(t => (
                      <div key={t.id} className="flex items-center justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold truncate">{t.name}</p>
                          <p className="text-xs text-slate-500">NT$ {t.price}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => handleTicketChange(t.id, -1)}
                            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200"
                          >
                            -
                          </button>
                          <span className="w-4 text-center font-bold">{selection[t.id] || 0}</span>
                          <button 
                            onClick={() => handleTicketChange(t.id, 1)}
                            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}

                    <div className="pt-4 border-t">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-slate-500">總計金額</span>
                        <span className="text-xl font-bold text-indigo-600">NT$ {totalAmount}</span>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setShowRegForm(false)}
                          className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-lg font-bold"
                        >
                          取消
                        </button>
                        <button 
                          disabled={totalCount === 0}
                          onClick={() => onRegister(event.id, selection)}
                          className={`flex-[2] py-3 rounded-lg font-bold transition ${
                            totalCount === 0 ? 'bg-slate-200 text-slate-400' : 'bg-indigo-600 text-white hover:bg-indigo-700'
                          }`}
                        >
                          確認付款
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>一鍵快速報名，隨時退票</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>即時獲得數位電子票券</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
