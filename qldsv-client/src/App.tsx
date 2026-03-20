import { useState, useEffect } from 'react';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';

// BỔ SUNG QUAN TRỌNG: Định nghĩa kiểu User để các file khác (Dashboard, Login) import vào không bị lỗi
export interface User {
    USERNAME: string;
    HOTEN: string;
    NHOM: 'PGV' | 'KHOA' | 'SV' | 'GIANGVIEN';
}

function App() {
    // Khai báo state với kiểu User | null
    const [user, setUser] = useState<User | null>(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    useEffect(() => {
        if (user) {
            localStorage.setItem('user', JSON.stringify(user));
        } else {
            localStorage.removeItem('user');
        }
    }, [user]);

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
            {/* SỬA LỖI PROPS: Đã đổi setUser thành onLoginSuccess và onLogout cho khớp với các component con */}
            {user ? (
                <Dashboard user={user} onLogout={() => setUser(null)} />
            ) : (
                <LoginForm onLoginSuccess={setUser} />
            )}
        </div>
    );
}

export default App;