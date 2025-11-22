
import React from 'react';
import type { ChildNgoanRecord, TeacherInfo } from '../types';
import InputGroup from '../components/InputGroup';

interface TeacherManagementProps {
  record: ChildNgoanRecord;
  setRecord: React.Dispatch<React.SetStateAction<ChildNgoanRecord>>;
}

const TeacherManagement: React.FC<TeacherManagementProps> = ({ record, setRecord }) => {
    
    const handleAddTeacher = () => {
        setRecord(prev => ({
            ...prev,
            teachers: [
                ...prev.teachers,
                { id: Date.now().toString(), name: '', phone: '', email: '' }
            ]
        }));
    };

    const handleTeacherChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setRecord(prev => {
            const newTeachers = [...prev.teachers];
            newTeachers[index] = { ...newTeachers[index], [name]: value };
            return { ...prev, teachers: newTeachers };
        });
    };

    const handleRemoveTeacher = (id: string) => {
        setRecord(prev => ({
            ...prev,
            teachers: prev.teachers.filter(t => t.id !== id)
        }));
    };

    return (
        <div className="space-y-6 bg-gray-50 -m-6 p-6">
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <div className="flex justify-between items-center border-b pb-3 mb-6">
                    <h3 className="text-lg font-semibold text-gray-800">Danh sách giáo viên phụ trách</h3>
                    <button onClick={handleAddTeacher} className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 font-semibold shadow-sm inline-flex items-center gap-2">
                        <i className="fa-solid fa-plus"></i>
                        Thêm
                    </button>
                </div>

                <div className="space-y-6">
                    {record.teachers.map((teacher, index) => (
                        <div key={teacher.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end p-4 border rounded-md bg-gray-50">
                            <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <InputGroup label="Họ và tên" id={`teacher_name_${index}`} name="name" value={teacher.name} onChange={e => handleTeacherChange(index, e)} />
                                <InputGroup label="Điện thoại" id={`teacher_phone_${index}`} name="phone" value={teacher.phone} onChange={e => handleTeacherChange(index, e)} />
                                <InputGroup label="Email" id={`teacher_email_${index}`} name="email" value={teacher.email} onChange={e => handleTeacherChange(index, e)} />
                            </div>
                            <div>
                                <button onClick={() => handleRemoveTeacher(teacher.id)} className="w-full px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 font-semibold inline-flex items-center justify-center gap-2">
                                    <i className="fa-solid fa-trash-alt"></i>
                                    Xóa
                                </button>
                            </div>
                        </div>
                    ))}
                    {record.teachers.length === 0 && (
                        <p className="text-center text-gray-500 italic">Chưa có giáo viên nào được thêm.</p>
                    )}
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
                <button className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-semibold">Đóng</button>
                <button className="px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 font-semibold shadow-sm">Lưu thay đổi</button>
            </div>
        </div>
    );
};

export default TeacherManagement;
