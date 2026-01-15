
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Plus, 
  Ticket, 
  CheckCircle, 
  LayoutDashboard, 
  LogOut, 
  User as UserIcon,
  Search,
  Scan,
  MoreVertical,
  X,
  CreditCard,
  QrCode
} from 'lucide-react';
import { User, UserRole, Event, EventStatus, Registration, TicketType } from './types';
import AuthModal from './components/Auth';
import EventList from './components/EventList';
import EventDetail from './components/EventDetail';
import UserCenter from './components/UserCenter';
import Management from './components/Management';
import CheckIn from './components/CheckIn';

const INITIAL_EVENTS: Event[] = [
  {
    id: '1',
    title: '2024 科技創新高峰會',
    description: '年度最重要的科技盛事，匯集全球頂尖開發者與創投。深入探討 AI、Web3 與永續科技的未來發展。',
    date: '2024-11-20 09:00',
    location: '台北南港展覽館 1 館',
    imageUrl: 'https://picsum.photos/seed/tech/800/400',
    tickets: [
      { id: 't1', name: '早鳥票', price: 1500 },
      { id: 't2', name: '標準票', price: 2500 },
      { id: 't3', name: 'VIP票', price: 5000 }
    ],
    capacity: 100,
    currentBookings: 85,
    organizerId: 'admin',
    status: EventStatus.PUBLISHED
  },
  {
    id: '2',
    title: '城市微醺：精釀啤酒節',
    description: '享受在地精釀啤酒，搭配特色美食與現場爵士樂演出。一個輕鬆愉快的週末午後選擇。',
    date: '2024-12-05 14:00',
    location: '華山 1914 文化創意產業園區',
    imageUrl: 'https://picsum.photos/seed/beer/800/400',
    tickets: [
      { id: 't4', name: '一般票', price: 500 },
      { id: 't5', name: '品酒大師套票', price: 1200 }
    ],
    capacity: 200,
    currentBookings: 198,
    organizerId: 'staff1',
    status: EventStatus.PUBLISHED
  }
];

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [events, setEvents] = useState<Event[]>(INITIAL_EVENTS);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [activeTab, setActiveTab] = useState<'home' | 'my-tickets' | 'management' | 'check-in'>('home');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [staffList, setStaffList] = useState<User[]>([]);

  // Simulate persistent data for demo
  useEffect(() => {
    const savedUser = localStorage.getItem('event_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('event_user', JSON.stringify(u));
    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('event_user');
    setActiveTab('home');
  };

  const openAuth = () => setIsAuthOpen(true);

  const registerForEvent = (eventId: string, ticketSelection: { [ticketId: string]: number }) => {
    if (!user) {
      openAuth();
      return;
    }

    const event = events.find(e => e.id === eventId);
    if (!event) return;

    const totalTickets = Object.values(ticketSelection).reduce((acc, val) => acc + val, 0);
    if (event.currentBookings + totalTickets > event.capacity) {
      alert('抱歉，名額不足');
      return;
    }

    const newRegistration: Registration = {
      id: `reg-${Date.now()}`,
      eventId,
      userId: user.id,
      userName: user.name,
      ticketSelection,
      qrCode: `TICKET-${Date.now()}-${user.id}`,
      isUsed: false,
      registrationDate: new Date().toISOString()
    };

    setRegistrations(prev => [...prev, newRegistration]);
    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, currentBookings: e.currentBookings + totalTickets } : e));
    alert('報名成功！您可以在「我的票券」查看 QR Code');
    setSelectedEventId(null);
  };

  const updateEvent = (updatedEvent: Event) => {
    setEvents(prev => {
      const exists = prev.find(e => e.id === updatedEvent.id);
      if (exists) {
        return prev.map(e => e.id === updatedEvent.id ? updatedEvent : e);
      }
      return [...prev, updatedEvent];
    });
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm px-4 md:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Calendar className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              EventMaster
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setActiveTab('home')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition ${activeTab === 'home' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'}`}
            >
              探索活動
            </button>
            
            {user && (
              <>
                {user.role === UserRole.MEMBER && (
                  <button 
                    onClick={() => setActiveTab('my-tickets')}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition ${activeTab === 'my-tickets' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'}`}
                  >
                    我的票券
                  </button>
                )}
                {(user.role === UserRole.STAFF || user.role === UserRole.ADMIN) && (
                  <button 
                    onClick={() => setActiveTab('management')}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition ${activeTab === 'management' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'}`}
                  >
                    活動管理
                  </button>
                )}
              </>
            )}

            {user ? (
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-slate-200">
                <div className="hidden md:block text-right">
                  <p className="text-sm font-semibold">{user.name}</p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">{user.role}</p>
                </div>
                <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-red-500 transition">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={openAuth}
                className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-indigo-700 transition shadow-lg shadow-indigo-100"
              >
                登入 / 註冊
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">
        {activeTab === 'home' && (
          <EventList 
            events={events.filter(e => e.status === EventStatus.PUBLISHED)} 
            onSelectEvent={setSelectedEventId} 
          />
        )}
        
        {activeTab === 'my-tickets' && user && (
          <UserCenter 
            registrations={registrations.filter(r => r.userId === user.id)}
            events={events}
          />
        )}

        {activeTab === 'management' && user && (
          <Management 
            user={user} 
            events={events} 
            onUpdateEvent={updateEvent} 
            onDeleteEvent={deleteEvent}
            onOpenCheckIn={(id) => {
              setSelectedEventId(id);
              setActiveTab('check-in');
            }}
          />
        )}

        {activeTab === 'check-in' && selectedEventId && (
          <CheckIn 
            eventId={selectedEventId}
            events={events}
            registrations={registrations}
            onUpdateRegistration={(reg) => setRegistrations(prev => prev.map(r => r.id === reg.id ? reg : r))}
            onBack={() => setActiveTab('management')}
          />
        )}
      </main>

      {/* Detail Modal */}
      {selectedEventId && activeTab !== 'check-in' && (
        <EventDetail 
          event={events.find(e => e.id === selectedEventId)!}
          user={user}
          onClose={() => setSelectedEventId(null)}
          onRegister={registerForEvent}
          onOpenCheckIn={() => setActiveTab('check-in')}
        />
      )}

      {/* Auth Modal */}
      {isAuthOpen && (
        <AuthModal 
          onClose={() => setIsAuthOpen(false)} 
          onLogin={handleLogin} 
        />
      )}

      <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-500 text-sm">
        <p>© 2024 EventMaster 活動報名系統. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default App;
