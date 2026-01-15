
import React, { useState } from 'react';
import { X, Mail, Lock, User as UserIcon, Phone, ArrowRight, Shield, ShieldCheck, UserCircle } from 'lucide-react';
import { User, UserRole } from '../types';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (user: User) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLogin }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    role: UserRole.MEMBER
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name || (formData.email.split('@')[0]),
      email: formData.email,
      phone: formData.phone || '0900-000-000',
      role: formData.role
    };
    onLogin(newUser);
  };

  // 測試用快速登入函式
  const quickLogin = (role: UserRole) => {
    const roleNames = {
      [UserRole.MEMBER]: '測試一般會員',
      [UserRole.STAFF]: '測試主辦員工',
      [UserRole.ADMIN]: '測試系統管理員',
      [UserRole.GUEST]: '訪客'
    };
    
    const newUser: User = {
      id: `test-${role.toLowerCase()}-${Math.random().toString(36).substr(2, 4)}`,
      name: roleNames[role],
      email: `test-${role.toLowerCase()}@example.com`,
      phone: '0912-345-678',
      role: role
    };
    onLogin(newUser);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">
              {mode === 'login' ? '歡迎回來' : '建立帳號'}
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition">
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600">全名</label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      required
                      type="text" 
                      placeholder="陳小明"
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600">手機號碼</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      required
                      type="tel" 
                      placeholder="0912-345-678"
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600">身分設定 (註冊用)</label>
                  <select 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition"
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value as UserRole})}
                  >
                    <option value={UserRole.MEMBER}>一般會員</option>
                    <option value={UserRole.STAFF}>主辦方員工</option>
                    <option value={UserRole.ADMIN}>系統管理員</option>
                  </select>
                </div>
              </>
            )}

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-600">電子郵件</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  required
                  type="email" 
                  placeholder="name@example.com"
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-600">密碼</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  required
                  type="password" 
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
            >
              {mode === 'login' ? '登入系統' : '註冊帳號'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          {/* 測試登入區 */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
              開發者測試快速登入
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button 
                onClick={() => quickLogin(UserRole.MEMBER)}
                className="flex flex-col items-center gap-2 p-3 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-xl transition group"
              >
                <UserCircle className="w-6 h-6 text-slate-400 group-hover:text-blue-500" />
                <span className="text-[11px] font-bold text-slate-600 group-hover:text-blue-600">測試會員</span>
              </button>
              <button 
                onClick={() => quickLogin(UserRole.STAFF)}
                className="flex flex-col items-center gap-2 p-3 bg-slate-50 hover:bg-amber-50 border border-slate-200 hover:border-amber-200 rounded-xl transition group"
              >
                <Shield className="w-6 h-6 text-slate-400 group-hover:text-amber-500" />
                <span className="text-[11px] font-bold text-slate-600 group-hover:text-amber-600">測試員工</span>
              </button>
              <button 
                onClick={() => quickLogin(UserRole.ADMIN)}
                className="flex flex-col items-center gap-2 p-3 bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 rounded-xl transition group"
              >
                <ShieldCheck className="w-6 h-6 text-slate-400 group-hover:text-rose-500" />
                <span className="text-[11px] font-bold text-slate-600 group-hover:text-rose-600">測試管理員</span>
              </button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500">
              {mode === 'login' ? '還沒有帳號？' : '已經有帳號？'}
              <button 
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                className="ml-1 text-indigo-600 font-semibold hover:underline"
              >
                {mode === 'login' ? '立即註冊' : '登入帳號'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
