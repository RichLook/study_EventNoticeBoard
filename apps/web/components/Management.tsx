
import React, { useState } from 'react';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  CheckCircle, 
  Clock, 
  Users, 
  MoreVertical, 
  Eye, 
  AlertCircle,
  Scan,
  X
} from 'lucide-react';
import { Event, User, UserRole, EventStatus } from '../types';

interface ManagementProps {
  user: User;
  events: Event[];
  onUpdateEvent: (e: Event) => void;
  onDeleteEvent: (id: string) => void;
  onOpenCheckIn: (id: string) => void;
}

const Management: React.FC<ManagementProps> = ({ user, events, onUpdateEvent, onDeleteEvent, onOpenCheckIn }) => {
  const [activeTab, setActiveTab] = useState<'my-events' | 'pending-review' | 'staff-management'>('my-events');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  const isAdmin = user.role === UserRole.ADMIN;
  
  const filteredEvents = isAdmin && activeTab === 'pending-review' 
    ? events.filter(e => e.status === EventStatus.PENDING)
    : events.filter(e => isAdmin || e.organizerId === user.id);

  const handleCreateEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newEvent: Event = {
      id: editingEvent?.id || Math.random().toString(36).substr(2, 9),
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      date: formData.get('date') as string,
      location: formData.get('location') as string,
      imageUrl: (formData.get('image') as string) || 'https://picsum.photos/800/400',
      capacity: parseInt(formData.get('capacity') as string),
      currentBookings: editingEvent?.currentBookings || 0,
      organizerId: user.id,
      status: isAdmin ? EventStatus.PUBLISHED : EventStatus.PENDING,
      tickets: [
        { id: 't-std', name: '標準票', price: parseInt(formData.get('price') as string) || 0 }
      ]
    };

    onUpdateEvent(newEvent);
    setIsFormOpen(false);
    setEditingEvent(null);
    alert(isAdmin ? '活動已發布！' : '活動已送出審核。');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold mb-2">管理後台</h2>
          <p className="text-slate-500">
            {isAdmin ? '監控整個系統的活動與人員。' : '建立與管理您的專屬活動。'}
          </p>
        </div>
        <button 
          onClick={() => { setEditingEvent(null); setIsFormOpen(true); }}
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition shadow-lg shadow-indigo-100"
        >
          <Plus className="w-5 h-5" />
          建立新活動
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200">
        <button 
          onClick={() => setActiveTab('my-events')}
          className={`px-6 py-3 text-sm font-bold transition border-b-2 ${activeTab === 'my-events' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-indigo-600'}`}
        >
          {isAdmin ? '所有活動' : '我的活動'}
        </button>
        {isAdmin && (
          <button 
            onClick={() => setActiveTab('pending-review')}
            className={`px-6 py-3 text-sm font-bold transition border-b-2 flex items-center gap-2 ${activeTab === 'pending-review' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-indigo-600'}`}
          >
            待審核
            {events.filter(e => e.status === EventStatus.PENDING).length > 0 && (
              <span className="bg-amber-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                {events.filter(e => e.status === EventStatus.PENDING).length}
              </span>
            )}
          </button>
        )}
      </div>

      {/* Event Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">活動名稱</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">時間/地點</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">狀態</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-center">報名人數</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">管理操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEvents.map(event => (
                <tr key={event.id} className="hover:bg-slate-50/50 transition">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-200 overflow-hidden shrink-0">
                        <img src={event.imageUrl} className="w-full h-full object-cover" />
                      </div>
                      <span className="font-bold text-slate-700">{event.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-sm font-medium">{event.date}</p>
                    <p className="text-xs text-slate-400">{event.location}</p>
                  </td>
                  <td className="px-6 py-5">
                    {event.status === EventStatus.PUBLISHED ? (
                      <span className="inline-flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-bold">
                        <CheckCircle className="w-3 h-3" /> 已發布
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-1 rounded text-xs font-bold">
                        <Clock className="w-3 h-3" /> 待審核
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-center">
                      <p className="text-sm font-bold">{event.currentBookings} / {event.capacity}</p>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div 
                          className={`h-full transition-all ${event.currentBookings >= event.capacity ? 'bg-red-500' : 'bg-indigo-500'}`}
                          style={{ width: `${(event.currentBookings / event.capacity) * 100}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right space-x-2">
                    <button 
                      onClick={() => onOpenCheckIn(event.id)}
                      className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                      title="驗票"
                    >
                      <Scan className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => { setEditingEvent(event); setIsFormOpen(true); }}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                    >
                      <Edit3 className="w-5 h-5" />
                    </button>
                    {isAdmin && (
                      <button 
                        onClick={() => { if(confirm('確定刪除？')) onDeleteEvent(event.id); }}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filteredEvents.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-slate-400">
                    目前尚無活動資料。
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsFormOpen(false)} />
          <div className="relative bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold">{editingEvent ? '編輯活動' : '新增活動'}</h3>
              <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-slate-50 rounded-full">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleCreateEvent} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="text-sm font-bold text-slate-600 mb-1 block">活動名稱</label>
                <input required name="title" defaultValue={editingEvent?.title} className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" placeholder="例如：2024 產品發佈會" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-slate-600 mb-1 block">日期時間</label>
                  <input required name="date" type="datetime-local" defaultValue={editingEvent?.date?.replace(' ', 'T')} className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none" />
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-600 mb-1 block">名額上限</label>
                  <input required name="capacity" type="number" defaultValue={editingEvent?.capacity} className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none" placeholder="100" />
                </div>
              </div>
              <div>
                <label className="text-sm font-bold text-slate-600 mb-1 block">地點</label>
                <input required name="location" defaultValue={editingEvent?.location} className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none" placeholder="輸入詳細地址" />
              </div>
              <div>
                <label className="text-sm font-bold text-slate-600 mb-1 block">標準票價 (NT$)</label>
                <input required name="price" type="number" defaultValue={editingEvent?.tickets[0]?.price} className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none" placeholder="500" />
              </div>
              <div>
                <label className="text-sm font-bold text-slate-600 mb-1 block">活動描述</label>
                <textarea required name="description" rows={4} defaultValue={editingEvent?.description} className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none" placeholder="描述活動精彩細節..." />
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition">
                  {isAdmin ? '立即發布' : '提交審核'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Management;
