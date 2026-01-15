
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Scan, 
  Search, 
  CheckCircle, 
  XCircle, 
  User as UserIcon,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { Event, Registration } from '../types';

interface CheckInProps {
  eventId: string;
  events: Event[];
  registrations: Registration[];
  onUpdateRegistration: (reg: Registration) => void;
  onBack: () => void;
}

const CheckIn: React.FC<CheckInProps> = ({ eventId, events, registrations, onUpdateRegistration, onBack }) => {
  const [mode, setMode] = useState<'scan' | 'manual'>('scan');
  const [searchInput, setSearchInput] = useState('');
  const [scanResult, setScanResult] = useState<Registration | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const event = events.find(e => e.id === eventId);
  const eventRegs = registrations.filter(r => r.eventId === eventId);

  const handleManualSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setScanResult(null);

    const found = eventRegs.find(r => 
      r.qrCode === searchInput || 
      r.userName.includes(searchInput) ||
      r.id === searchInput
    );

    if (found) {
      setScanResult(found);
    } else {
      setErrorMessage('找不到該筆訂單或參加者。');
    }
  };

  const handleConfirmCheckIn = () => {
    if (scanResult) {
      if (scanResult.isUsed) {
        setErrorMessage('該票券已核銷過。');
        setScanResult(null);
        return;
      }
      onUpdateRegistration({ ...scanResult, isUsed: true });
      alert(`核銷成功！\n參加者：${scanResult.userName}`);
      setScanResult(null);
      setSearchInput('');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h2 className="text-2xl font-bold">{event?.title}</h2>
          <p className="text-sm text-slate-500">驗票系統入口</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
        <div className="flex bg-slate-100 p-1 rounded-xl mb-8">
          <button 
            onClick={() => { setMode('scan'); setScanResult(null); setErrorMessage(null); }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition ${mode === 'scan' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Scan className="w-5 h-5" /> 掃描 QR Code
          </button>
          <button 
            onClick={() => { setMode('manual'); setScanResult(null); setErrorMessage(null); }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition ${mode === 'manual' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Search className="w-5 h-5" /> 手動輸入
          </button>
        </div>

        {mode === 'scan' ? (
          <div className="space-y-6">
             <div className="aspect-square bg-slate-900 rounded-2xl relative overflow-hidden flex flex-col items-center justify-center text-white/50 border-4 border-slate-100 shadow-inner">
                {/* Simulation for scanner */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/20 to-transparent animate-scan"></div>
                <Scan className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-sm">請將相機對準 QR Code</p>
                <p className="text-xs mt-2 opacity-50 italic">模擬環境中，請使用手動輸入測試</p>

                <style>{`
                  @keyframes scan {
                    0% { top: -100%; }
                    100% { top: 100%; }
                  }
                  .animate-scan {
                    position: absolute;
                    width: 100%;
                    height: 50%;
                    animation: scan 2s linear infinite;
                  }
                `}</style>
             </div>
             <p className="text-center text-sm text-slate-400">若相機無法正常運作，請切換至手動輸入。</p>
          </div>
        ) : (
          <form onSubmit={handleManualSearch} className="space-y-4">
            <div>
              <label className="text-sm font-bold text-slate-600 mb-1 block">訂單編號或姓名</label>
              <div className="flex gap-2">
                <input 
                  value={searchInput}
                  onChange={e => setSearchInput(e.target.value)}
                  className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="輸入編號 TICKET-..."
                />
                <button type="submit" className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition">
                  搜尋
                </button>
              </div>
            </div>
          </form>
        )}

        {errorMessage && (
          <div className="mt-6 bg-red-50 border border-red-100 p-4 rounded-xl flex items-center gap-3 text-red-600 animate-in slide-in-from-top-2">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <p className="text-sm font-bold">{errorMessage}</p>
          </div>
        )}

        {scanResult && (
          <div className="mt-8 bg-white border-2 border-indigo-600 rounded-2xl overflow-hidden animate-in zoom-in-95">
            <div className="bg-indigo-600 p-4 text-white flex justify-between items-center">
              <span className="font-bold flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" /> 驗證成功
              </span>
              <button onClick={() => setScanResult(null)}>
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                  <UserIcon className="w-6 h-6 text-slate-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">參加者姓名</p>
                  <p className="text-lg font-bold">{scanResult.userName}</p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl">
                 <p className="text-xs text-slate-400 font-bold mb-2 uppercase tracking-wider">票種與張數</p>
                 <div className="space-y-2">
                   {Object.entries(scanResult.ticketSelection).map(([tId, count]) => {
                     const t = event?.tickets.find(tk => tk.id === tId);
                     // Fix: Explicitly cast count to number to resolve 'unknown' type comparison error
                     const c = count as number;
                     return c > 0 ? (
                       <div key={tId} className="flex justify-between items-center bg-white p-3 rounded-lg border border-slate-100">
                         <span className="font-semibold text-slate-700">{t?.name || tId}</span>
                         <span className="text-lg font-bold text-indigo-600">x {c}</span>
                       </div>
                     ) : null;
                   })}
                 </div>
              </div>

              {scanResult.isUsed ? (
                <div className="bg-amber-50 text-amber-600 p-4 rounded-xl text-center border border-amber-100">
                  <p className="font-bold">此票券先前已於 {new Date().toLocaleTimeString()} 完成核銷</p>
                </div>
              ) : (
                <button 
                  onClick={handleConfirmCheckIn}
                  className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-100"
                >
                  確認核銷並入場
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="bg-slate-100 rounded-2xl p-6 flex items-start gap-4">
        <div className="bg-white p-2 rounded-lg text-indigo-600">
          <CheckCircle className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-bold text-slate-700 mb-1">今日核銷狀況</h4>
          <p className="text-slate-500 text-sm">
            已入場：{eventRegs.filter(r => r.isUsed).length} 位 / 已報名：{eventRegs.length} 位
          </p>
        </div>
      </div>
    </div>
  );
};

export default CheckIn;
