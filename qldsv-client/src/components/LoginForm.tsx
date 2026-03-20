import React, { useState } from 'react';
import { User } from '../App';
import { LogIn, Server, Users, KeyRound } from 'lucide-react';

interface LoginFormProps {
  onLoginSuccess: (user: User) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLoginSuccess }) => {
  const [serverType, setServerType] = useState<'GOC' | 'SAO'>('GOC');
  const [role, setRole] = useState<'GIANGVIEN' | 'SINHVIEN'>('GIANGVIEN');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serverType, role, username, password }),
      });
      const data = await response.json();
      if (data.success) {
        onLoginSuccess(data.user);
      } else {
        setError(data.message || 'An unknown error occurred.');
      }
    } catch (err) {
      setError('Không thể kết nối đến máy chủ. Vui lòng kiểm tra lại.');
    } finally {
      setIsLoading(false);
    }
  };

  const usernameLabel = role === 'SINHVIEN' ? 'Mã Sinh Viên' : 'Tên đăng nhập';

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gray-50">
      <div className="w-full max-w-sm mx-auto overflow-hidden bg-white rounded-2xl shadow-xl">
        <div className="p-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-gray-900">Đăng Nhập</h2>
            <p className="mt-2 text-sm text-gray-500">Quản lý điểm hệ tín chỉ</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-gray-700">Server</label>
              <div className="relative mt-2">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <Server className="w-5 h-5 text-gray-400" />
                </span>
                <select
                  value={serverType}
                  onChange={(e) => setServerType(e.target.value as 'GOC' | 'SAO')}
                  className="w-full py-2 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  disabled={isLoading}
                >
                  <option value="GOC">Bản gốc</option>
                  <option value="SAO">Bản sao</option>
                </select>
              </div>
            </div>

            <div>
                <label className="text-sm font-medium text-gray-700">Vai trò</label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                    <label className={`flex items-center justify-center p-3 border rounded-lg cursor-pointer ${role === 'GIANGVIEN' ? 'bg-blue-500 text-white border-blue-500' : 'border-gray-300'}`}>
                        <input type="radio" name="role" value="GIANGVIEN" checked={role === 'GIANGVIEN'} onChange={(e) => setRole(e.target.value as 'GIANGVIEN' | 'SINHVIEN')} className="sr-only" />
                        <span>Giảng viên</span>
                    </label>
                     <label className={`flex items-center justify-center p-3 border rounded-lg cursor-pointer ${role === 'SINHVIEN' ? 'bg-blue-500 text-white border-blue-500' : 'border-gray-300'}`}>
                        <input type="radio" name="role" value="SINHVIEN" checked={role === 'SINHVIEN'} onChange={(e) => setRole(e.target.value as 'GIANGVIEN' | 'SINHVIEN')} className="sr-only"/>
                        <span>Sinh viên</span>
                    </label>
                </div>
            </div>

            <div>
              <label htmlFor="username" className="text-sm font-medium text-gray-700">{usernameLabel}</label>
              <div className="relative mt-2">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                      <Users className="w-5 h-5 text-gray-400" />
                  </span>
                  <input id="username" type="text" required value={username} onChange={(e) => setUsername(e.target.value)}
                      className="w-full py-2 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      disabled={isLoading} />
              </div>
            </div>

            <div>
              <label htmlFor="password"className="text-sm font-medium text-gray-700">Mật khẩu</label>
              <div className="relative mt-2">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                      <KeyRound className="w-5 h-5 text-gray-400" />
                  </span>
                  <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                      className="w-full py-2 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      disabled={isLoading} />
              </div>
            </div>
            
            {error && <p className="text-sm text-center text-red-600">{error}</p>}

            <button type="submit" className="btn btn-primary w-full gap-2" disabled={isLoading}>
              <LogIn size={18} />
              {isLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
