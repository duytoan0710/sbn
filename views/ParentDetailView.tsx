
import React, { useState, useMemo, useRef, useEffect } from 'react';
import type { ChildNgoanRecord } from '../types';
import GeneralInfo from './GeneralInfo';
import TeacherManagement from './GrowthCharts';
import PeriodicAssessments from './Vaccination';
import EndOfYearReview from './HealthMonitoring';

interface ParentDetailViewProps {
  record: ChildNgoanRecord;
  setRecord: React.Dispatch<React.SetStateAction<ChildNgoanRecord>>;
  allChildren: ChildNgoanRecord[];
  onSelectChild: (id: string) => void;
  viewMode: 'web' | 'mobile';
  setViewMode: (mode: 'web' | 'mobile') => void;
}

type Section = 'general' | 'assessments' | 'endOfYear' | 'teachers';

const menuItems: { id: Section; label: string; shortLabel: string; icon: string }[] = [
    { id: 'general', label: 'Thông tin của con', shortLabel: 'Thông tin', icon: 'fa-user' },
    { id: 'assessments', label: 'Đánh giá định kỳ', shortLabel: 'Đánh giá', icon: 'fa-calendar-check' },
    { id: 'endOfYear', label: 'Nhận xét cuối năm', shortLabel: 'Cuối năm', icon: 'fa-file-signature' },
    { id: 'teachers', label: 'Giáo viên phụ trách', shortLabel: 'Giáo viên', icon: 'fa-user-tie' },
];

const ParentDetailView: React.FC<ParentDetailViewProps> = ({ record, setRecord, allChildren, onSelectChild, viewMode, setViewMode }) => {
  const [activeSection, setActiveSection] = useState<Section>('general');
  const [isChildSelectorOpen, setIsChildSelectorOpen] = useState(false);
  const childSelectorRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
        if (childSelectorRef.current && !childSelectorRef.current.contains(event.target as Node)) {
            setIsChildSelectorOpen(false);
        }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
        document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [childSelectorRef]);
  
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
      case 'general': return <GeneralInfo record={record} setRecord={setRecord} viewMode="parent" />;
      case 'teachers': return <TeacherManagement record={record} setRecord={setRecord} viewMode="parent" />;
      case 'assessments': return <PeriodicAssessments record={record} setRecord={setRecord} viewMode="parent" />;
      case 'endOfYear': return <EndOfYearReview record={record} setRecord={setRecord} viewMode="parent" />;
      default: return null;
    }
  };
  
  const Header = () => (
    <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
         <div>
            <h2 className="text-2xl font-bold text-gray-800">
                Sổ bé ngoan
            </h2>
            
            {allChildren.length > 1 ? (
                <div className="mt-2 relative inline-block text-left w-full max-w-xs" ref={childSelectorRef}>
                    <div>
                        <button
                            type="button"
                            className="inline-flex justify-between items-center w-full rounded-lg border border-gray-300 shadow-sm px-4 py-3 bg-white text-lg font-semibold text-gray-800 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                            id="menu-button"
                            aria-expanded={isChildSelectorOpen}
                            aria-haspopup="true"
                            onClick={() => setIsChildSelectorOpen(!isChildSelectorOpen)}
                        >
                            {record.personalInfo.fullName}
                            <i
                                className={`fa-solid fa-chevron-down text-gray-400 -mr-1 ml-2 h-5 w-5 transition-transform duration-200 ${isChildSelectorOpen ? 'rotate-180' : ''}`}
                                aria-hidden="true"
                            ></i>
                        </button>
                    </div>

                    {isChildSelectorOpen && (
                        <div
                            className="origin-top-left absolute left-0 mt-2 w-full rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-20"
                            role="menu"
                            aria-orientation="vertical"
                            aria-labelledby="menu-button"
                        >
                            <div className="py-1" role="none">
                                {allChildren.map(child => (
                                    <button
                                        key={child.id}
                                        onClick={() => {
                                            onSelectChild(child.id);
                                            setIsChildSelectorOpen(false);
                                        }}
                                        className={`${
                                            record.id === child.id ? 'bg-teal-50 text-teal-800' : 'text-gray-700'
                                        } group flex items-center w-full px-4 py-3 text-sm hover:bg-teal-50 hover:text-teal-800`}
                                        role="menuitem"
                                    >
                                        <img src={child.personalInfo.photo || `https://ui-avatars.com/api/?name=${child.personalInfo.fullName.replace(/\s/g, '+')}&background=random`} alt={child.personalInfo.fullName} className="w-8 h-8 rounded-full mr-3 object-cover"/>
                                        <span className="flex-grow text-left font-medium">{child.personalInfo.fullName}</span>
                                         {record.id === child.id && (
                                            <i className="fa-solid fa-check text-teal-600 ml-3" aria-hidden="true"></i>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                 <p className="text-lg font-semibold text-gray-700 mt-2">{record.personalInfo.fullName}</p>
            )}

             <div className="flex items-center gap-4 text-gray-500 mt-2 text-sm">
                <span>Mã số: {record.recordId}</span>
                {ageString && (
                    <>
                        <span className="text-gray-300 select-none">|</span>
                        <span className="flex items-center gap-1.5">
                            <i className="fa-solid fa-cake-candles text-teal-500"></i>
                            {ageString}
                        </span>
                    </>
                )}
            </div>
        </div>
        <div className="bg-gray-200 p-1 rounded-lg shadow-sm flex-shrink-0 self-start">
            <button
                onClick={() => setViewMode('web')}
                className={`px-4 py-1 text-sm font-semibold rounded-md transition-colors ${viewMode === 'web' ? 'bg-white text-teal-700 shadow' : 'text-gray-600'}`}
            >
                <i className="fa-solid fa-desktop mr-2"></i>Web
            </button>
            <button
                onClick={() => setViewMode('mobile')}
                className={`px-4 py-1 text-sm font-semibold rounded-md transition-colors ${viewMode === 'mobile' ? 'bg-white text-teal-700 shadow' : 'text-gray-600'}`}
            >
                <i className="fa-solid fa-mobile-alt mr-2"></i>Mobile
            </button>
        </div>
    </div>
  );
  
  const MainContent = () => (
    <div className={viewMode === 'web' ? "flex flex-col md:flex-row gap-8" : ""}>
        {viewMode === 'web' && (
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
        )}
        
        <main className="flex-1">
            <div className="bg-white rounded-lg shadow-sm">
                {renderContent()}
            </div>
        </main>
    </div>
  );

  if (viewMode === 'mobile') {
      const MobileTabs = () => (
        <nav className="flex-shrink-0 bg-cyan-50 border-y border-gray-200">
            <div className="flex">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveSection(item.id)}
                        className={`flex-1 p-3 text-center transition-colors duration-200 border-r border-gray-200 last:border-r-0 ${
                            activeSection === item.id
                                ? 'bg-white text-teal-600'
                                : 'text-gray-500 hover:bg-white/50'
                        }`}
                        aria-current={activeSection === item.id ? 'page' : undefined}
                    >
                        <i className={`fa-solid ${item.icon} text-xl`}></i>
                        <span className="block text-xs font-semibold mt-1">{item.shortLabel}</span>
                    </button>
                ))}
            </div>
        </nav>
      );

      return (
          <div className="flex flex-col h-full">
              <header className="p-4 flex-shrink-0">
                  <Header />
              </header>
              <MobileTabs />
              <div className="flex-1 overflow-y-auto px-4 pt-4">
                  <MainContent />
              </div>
          </div>
      );
  }
  
  return (
    <div>
        <div className="mb-6">
            <Header />
        </div>
        <MainContent />
    </div>
  );
};

export default ParentDetailView;
