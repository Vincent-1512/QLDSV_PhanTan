import React, { useState } from 'react';
import { PlusCircle, Trash2, Save, Undo2, ChevronDown } from 'lucide-react';
import { User } from '../App';

interface ClassManagementProps {
    user: User;
}

// Fake data for demonstration
const fakeClasses = [
    { id: 1, MALOP: 'D15CNPM1', TENLOP: 'Lớp D15 Công nghệ phần mềm 1', KHOAHOC: '2015-2020', MAKHOA: 'CNTT' },
    { id: 2, MALOP: 'D16KT', TENLOP: 'Lớp D16 Kế toán', KHOAHOC: '2016-2021', MAKHOA: 'KT' },
    { id: 3, MALOP: 'D17AV', TENLOP: 'Lớp D17 Ngôn ngữ Anh', KHOAHOC: '2017-2022', MAKHOA: 'NN' },
    { id: 4, MALOP: 'D18GD', TENLOP: 'Lớp D18 Giáo dục tiểu học', KHOAHOC: '2018-2023', MAKHOA: 'SP' },
    { id: 5, MALOP: 'D19QTKD', TENLOP: 'Lớp D19 Quản trị kinh doanh', KHOAHOC: '2019-2024', MAKHOA: 'QTKD' },
];

const fakeKhoa = [
    { MAKHOA: 'CNTT', TENKHOA: 'Công nghệ thông tin' },
    { MAKHOA: 'KT', TENKHOA: 'Kế toán' },
    { MAKHOA: 'NN', TENKHOA: 'Ngoại ngữ' },
    { MAKHOA: 'SP', TENKHOA: 'Sư phạm' },
    { MAKHOA: 'QTKD', TENKHOA: 'Quản trị kinh doanh' },
]

const ClassManagement: React.FC<ClassManagementProps> = ({ user }) => {
    const [classes, setClasses] = useState(fakeClasses);
    const [selectedClass, setSelectedClass] = useState(fakeClasses[0]);

    const handleSelectClass = (lop: typeof fakeClasses[0]) => {
        setSelectedClass(lop);
    }

    return (
        <div className="h-full flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Quản lý Lớp học</h1>
                    <p className="text-sm text-gray-500">Thêm, xóa, sửa thông tin các lớp học trong hệ thống.</p>
                </div>
                <div className="flex items-center gap-2">
                    <label htmlFor="khoaSelect" className='text-sm font-medium'>Khoa:</label>
                    <div className="relative">
                        <select id="khoaSelect" className="appearance-none w-full sm:w-48 bg-white border border-gray-300 rounded-lg py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" disabled={user.NHOM !== 'PGV'}>
                            {fakeKhoa.map(k => <option key={k.MAKHOA} value={k.MAKHOA}>{k.TENKHOA}</option>)}
                        </select>
                        <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-2">
                <button className="btn btn-success gap-2"><PlusCircle size={16} /> Thêm</button>
                <button className="btn btn-danger gap-2"><Trash2 size={16} /> Xóa</button>
                <button className="btn btn-primary gap-2"><Save size={16} /> Ghi</button>
                <button className="btn btn-secondary gap-2"><Undo2 size={16} /> Phục hồi</button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 flex-grow">
                {/* Data Table */}
                <div className="xl:col-span-2 bg-white p-4 rounded-xl shadow-md">
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead className="border-b-2 border-gray-200">
                                <tr>
                                    <th className="p-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Mã Lớp</th>
                                    <th className="p-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Tên Lớp</th>
                                    <th className="p-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Khóa Học</th>
                                </tr>
                            </thead>
                            <tbody>
                                {classes.map((lop, index) => (
                                    <tr key={lop.id} onClick={() => handleSelectClass(lop)}
                                        className={`cursor-pointer border-b border-gray-200 ${selectedClass.id === lop.id ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
                                        <td className="p-4 whitespace-nowrap text-sm font-medium text-gray-900">{lop.MALOP}</td>
                                        <td className="p-4 whitespace-nowrap text-sm text-gray-600">{lop.TENLOP}</td>
                                        <td className="p-4 whitespace-nowrap text-sm text-gray-600">{lop.KHOAHOC}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Edit Form */}
                <div className="bg-white p-6 rounded-xl shadow-md flex flex-col">
                    <h2 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">Chi Tiết Lớp</h2>
                    <div className="space-y-4 flex-grow">
                        <div>
                            <label htmlFor="malop" className="block text-sm font-medium text-gray-600">Mã Lớp</label>
                            <input type="text" id="malop" value={selectedClass.MALOP} className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md" readOnly />
                        </div>
                        <div>
                            <label htmlFor="tenlop" className="block text-sm font-medium text-gray-600">Tên Lớp</label>
                            <input type="text" id="tenlop" defaultValue={selectedClass.TENLOP} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500" />
                        </div>
                        <div>
                            <label htmlFor="khoahoc" className="block text-sm font-medium text-gray-600">Khóa Học</label>
                            <input type="text" id="khoahoc" defaultValue={selectedClass.KHOAHOC} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500" />
                        </div>
                        <div>
                            <label htmlFor="makhoa-edit" className="block text-sm font-medium text-gray-600">Khoa</label>
                            <select id="makhoa-edit" defaultValue={selectedClass.MAKHOA} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500">
                                {fakeKhoa.map(k => <option key={k.MAKHOA} value={k.MAKHOA}>{k.TENKHOA}</option>)}
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClassManagement;
