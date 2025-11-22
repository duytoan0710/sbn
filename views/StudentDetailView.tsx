import React, { useState, useMemo } from 'react';
import type { ChildNgoanRecord } from '../types';
import GeneralInfo from './GeneralInfo';
import TeacherManagement from './GrowthCharts'; // Repurposed from GrowthCharts.tsx
import PeriodicAssessments from './Vaccination'; // Repurposed from Vaccination.tsx
import EndOfYearReview from './HealthMonitoring'; // Repurposed from HealthMonitoring.tsx

interface StudentDetailViewProps {
  record: ChildNgoanRecord;
  setRecord: React.Dispatch<React.SetStateAction<ChildNgoanRecord>>;
  onBack: () => void;
}

type Section = 'general' | 'teachers' | 'assessments' | 'endOfYear';

const menuItems: { id: Section; label: string; icon: string }[] = [
    { id: 'general', label: 'Thông tin học sinh', icon: 'fa-user' },
    { id: 'teachers', label: 'Giáo viên phụ trách', icon: 'fa-user-tie' },
    { id: 'assessments', label: 'Đánh giá định kỳ', icon: 'fa-calendar-check' },
    { id: 'endOfYear', label: 'Nhận xét cuối năm', icon: 'fa-file-signature' },
];

const StudentDetailView: React.FC<StudentDetailViewProps> = ({ record, setRecord, onBack }) => {
  const [activeSection, setActiveSection] = useState<Section>('general');

  const ageString = useMemo(() => {
    if (!record.personalInfo.dob) return null;
    const dob = new Date(record.personalInfo.dob);
    const today = new Date();
    
    let ageInMonths = (today.getFullYear() - dob.getFullYear()) * 12;
    ageInMonths -= dob.getMonth();
    ageInMonths += today.getMonth();
    
    if (today.getDate() < dob.getDate()) {
      ageInMonths--;
    }
    
    ageInMonths = ageInMonths <= 0 ? 0 : ageInMonths;

    if (ageInMonths < 24) {
        return `${ageInMonths} tháng tuổi`;
    }
    const years = Math.floor(ageInMonths / 12);
    return `${years} tuổi`;
  }, [record.personalInfo.dob]);

  const renderContent = () => {
    switch (activeSection) {
      case 'general': return <GeneralInfo record={record} setRecord={setRecord} />;
      case 'teachers': return <TeacherManagement record={record} setRecord={setRecord} />;
      case 'assessments': return <PeriodicAssessments record={record} setRecord={setRecord} />;
      case 'endOfYear': return <EndOfYearReview record={record} setRecord={setRecord} />;
      default: return null;
    }
  };

  return (
    <div>
        <div className="mb-6">
            <button onClick={onBack} className="text-teal-600 hover:text-teal-800 font-medium inline-flex items-center gap-2">
                <i className="fa-solid fa-arrow-left"></i>
                Trở về danh sách
            </button>
            <h2 className="text-2xl font-bold text-gray-800 mt-2">
                Sổ bé ngoan: {record.personalInfo.fullName || '(Học sinh mới)'}
            </h2>
             <div className="flex items-center gap-4 text-gray-500 mt-1">
                <span>Mã số: {record.recordId || '(Chưa có mã số)'}</span>
                {ageString && (
                    <>
                        <span className="text-gray-300 select-none">|</span>
                        <span className="flex items-center gap-2">
                            <i className="fa-solid fa-cake-candles text-teal-500"></i>
                            {ageString}
                        </span>
                    </>
                )}
            </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
            <aside className="md:w-56 flex-shrink-0">
                <nav className="flex flex-col space-y-1">
                    {menuItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveSection(item.id)}
                            className={`w-full text-left flex items-center gap-3 p-3 rounded-md text-base font-medium transition-colors ${
                                activeSection === item.id 
                                ? 'bg-teal-100 text-teal-700' 
                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                        >
                            <i className={`fa-solid ${item.icon} w-5 text-center flex-shrink-0`}></i>
                            <span>{item.label}</span>
                        </button>
                    ))}
                </nav>
            </aside>
            <main className="flex-1">
                <div className="bg-white rounded-lg shadow-sm">
                    {renderContent()}
                </div>
            </main>
        </div>
    </div>
  );
};

export default StudentDetailView;