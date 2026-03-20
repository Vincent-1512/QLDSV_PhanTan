import React, { useState, ReactNode } from 'react';
import { User } from '../App';
import { 
    LayoutDashboard, LogOut, ChevronsLeft, ChevronsRight, Menu, X,
    BookCopy, GraduationCap, School, FilePenLine, UserPlus, ClipboardCheck 
} from 'lucide-react';
import ClassManagement from './ClassManagement';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

// Define menu items available for each role
const menuConfig: Record<User['NHOM'], { name: string; icon: React.FC<any>; component: string }[]> = {
  PGV: [
    { name: 'Nhập Lớp', icon: School, component: 'ClassManagement' },
    { name: 'Nhập Môn Học', icon: BookCopy, component: 'SubjectManagement' },
    { name: 'Mở Lớp Tín Chỉ', icon: GraduationCap, component: 'CreditClassManagement' },
    { name: 'Nhập Điểm', icon: FilePenLine, component: 'GradeManagement' },
    { name: 'Tạo Tài Khoản', icon: UserPlus, component: 'AccountCreation' },
  ],
  KHOA: [
    { name: 'Nhập Điểm', icon: FilePenLine, component: 'GradeManagement' },
    { name: 'Tạo Tài Khoản', icon: UserPlus, component: 'AccountCreation' },
  ],
  SV: [
    { name: 'Đăng Ký Tín Chỉ', icon: GraduationCap, component: 'CreditClassRegistration' },
    { name: 'Xem Điểm', icon: ClipboardCheck, component: 'ViewGrades' },
  ],
  GIANGVIEN: [
    { name: 'Nhập Điểm', icon: FilePenLine, component: 'GradeManagement' },
  ]
};


const WelcomeView: React.FC<{user: User}> = ({ user }) => (
    <div className="p-8 flex flex-col items-center justify-center text-center h-full">
      <LayoutDashboard size={64} className="text-blue-500" />
      <h1 className="mt-4 text-4xl font-bold text-gray-800">Chào mừng, {user.HOTEN}!</h1>
      <p className="mt-2 text-lg text-gray-600">Bạn đã đăng nhập với vai trò <span className="font-semibold text-blue-600">{user.NHOM}</span>.</p>
      <p className="mt-4 max-w-md">Sử dụng thanh điều hướng bên trái để chọn các chức năng và bắt đầu công việc của bạn.</p>
    </div>
);

const PlaceholderView: React.FC<{ title: string }> = ({ title }) => (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800">Chức năng: {title}</h1>
      <div className="mt-4 p-8 bg-gray-100 rounded-lg">
        <p>Giao diện cho chức năng "{title}" sẽ được xây dựng ở đây.</p>
      </div>
    </div>
);

const Sidebar: React.FC<{ isCollapsed: boolean, user: User, activeView: string, setActiveView: (view: string) => void, onLogout: () => void }> = 
({ isCollapsed, user, activeView, setActiveView, onLogout }) => {
    const accessibleMenus = menuConfig[user.NHOM] || [];
    return (
        <aside className={`bg-gray-900 text-gray-300 flex flex-col transition-all duration-300 ease-in-out ${isCollapsed ? 'w-20' : 'w-64'}`}>
            <div className="h-16 flex items-center justify-center border-b border-gray-800">
                <LayoutDashboard className="text-blue-400" size={28}/>
                {!isCollapsed && <h1 className="ml-3 text-xl font-bold text-white">Quản Lý Điểm</h1>}
            </div>
            <nav className="flex-1 px-3 py-4 space-y-2">
                {accessibleMenus.map((item) => (
                    <a key={item.name} href="#" onClick={(e) => { e.preventDefault(); setActiveView(item.component); }}
                        title={item.name}
                        className={`flex items-center py-2.5 px-4 rounded-lg transition-colors duration-200 relative ${ activeView === item.component ? 'bg-blue-600 text-white' : 'hover:bg-gray-800' }`}>
                        <item.icon size={20} />
                        {!isCollapsed && <span className="ml-4 font-medium">{item.name}</span>}
                        {activeView === item.component && !isCollapsed && <div className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 bg-white rounded-r-full"></div>}
                    </a>
                ))}
            </nav>
            <div className="px-3 py-4 border-t border-gray-800">
                <a href="#" onClick={(e) => {e.preventDefault(); onLogout()}} title="Đăng xuất" className="flex items-center py-2.5 px-4 rounded-lg hover:bg-red-800">
                    <LogOut size={20} />
                    {!isCollapsed && <span className="ml-4 font-medium">Đăng xuất</span>}
                </a>
            </div>
        </aside>
    );
};

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [activeView, setActiveView] = useState('Welcome');
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderContent = (): ReactNode => {
    if (activeView === 'Welcome') return <WelcomeView user={user} />;
    if (activeView === 'ClassManagement') return <ClassManagement user={user}/>;
    const selectedMenu = (menuConfig[user.NHOM] || []).find(m => m.component === activeView);
    return <PlaceholderView title={selectedMenu?.name || 'Không rõ'} />;
  };

  return (
    <div className="flex h-screen bg-gray-100">
        {/* Desktop Sidebar */}
        <div className="hidden lg:flex">
             <Sidebar 
                isCollapsed={isSidebarCollapsed} 
                user={user}
                activeView={activeView}
                setActiveView={setActiveView}
                onLogout={onLogout}
            />
        </div>
       
        {/* Mobile Sidebar */}
        {isMobileMenuOpen && (
             <div className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden" onClick={() => setMobileMenuOpen(false)}>
                <div className="absolute left-0 top-0 h-full" onClick={(e) => e.stopPropagation()}>
                     <Sidebar 
                        isCollapsed={false} 
                        user={user}
                        activeView={activeView}
                        setActiveView={(view) => { setActiveView(view); setMobileMenuOpen(false); }}
                        onLogout={onLogout}
                    />
                </div>
            </div>
        )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-4 lg:px-6">
            <div className="flex items-center gap-4">
                 <button onClick={() => setSidebarCollapsed(!isSidebarCollapsed)} className="hidden lg:block p-2 rounded-full hover:bg-gray-200">
                    {isSidebarCollapsed ? <ChevronsRight/> : <ChevronsLeft/>}
                </button>
                 <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 rounded-full hover:bg-gray-200">
                    <Menu/>
                </button>
                <h1 className="text-lg font-semibold">QUẢN LÝ ĐIỂM HỆ TÍN CHỈ</h1>
            </div>
            <div className="flex items-center gap-4">
                <div className="text-right">
                    <p className="font-semibold text-gray-800 text-sm">{user.HOTEN}</p>
                    <p className="text-xs text-gray-500 font-medium tracking-wide">{user.NHOM}</p>
                </div>
                 <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                    {user.HOTEN.charAt(0)}
                </div>
            </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">{renderContent()}</main>
      </div>
    </div>
  );
};

export default Dashboard;
