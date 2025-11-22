

import React, { useState, useMemo, useEffect } from 'react';
import type { ChildNgoanRecord } from '../types';

interface DigitalSignaturesProps {
  records: ChildNgoanRecord[];
  schoolYearFilter: string;
}

type YearlyStatus = 'NOT_CREATED' | 'XML_CREATED' | 'TEACHER_SIGNED' | 'PRINCIPAL_SIGNED' | 'COMPLETED';
type UserRole = 'teacher' | 'principal' | 'clerk';
type StepStatus = 'completed' | 'pending' | 'waiting';

interface YearlySignatureState {
  [schoolYear: string]: {
    status: YearlyStatus;
  }
}

const roleConfig: { [key in UserRole]: { name: string; icon: string } } = {
  teacher: { name: 'Giáo viên', icon: 'fa-chalkboard-user' },
  principal: { name: 'Hiệu trưởng', icon: 'fa-user-tie' },
  clerk: { name: 'Văn thư', icon: 'fa-stamp' },
};

const statusOrder: YearlyStatus[] = ['NOT_CREATED', 'XML_CREATED', 'TEACHER_SIGNED', 'PRINCIPAL_SIGNED', 'COMPLETED'];

const steps = [
    { title: 'Giáo viên tạo file XML', icon: 'fa-file-code' },
    { title: 'Giáo viên ký số', icon: 'fa-signature' },
    { title: 'Hiệu trưởng ký số', icon: 'fa-user-tie' },
    { title: 'Văn thư ký số', icon: 'fa-stamp' }
];

const ProcessStep: React.FC<{ title: string; icon: string; status: StepStatus; }> = ({ title, icon, status }) => {
    const config: { [key in StepStatus]: { icon: string; color: string; ringColor: string; bgColor: string } } = {
        completed: { icon: 'fa-check', color: 'teal', ringColor: 'ring-teal-500', bgColor: 'bg-teal-500' },
        pending: { icon: 'fa-user', color: 'sky', ringColor: 'ring-sky-500', bgColor: 'bg-white text-sky-600 border-2 border-sky-500' },
        waiting: { icon: 'fa-circle', color: 'gray', ringColor: 'ring-gray-300', bgColor: 'bg-gray-300' },
    };

    const getIcon = () => {
        if (status === 'completed') return 'fa-check';
        if (status === 'pending') return icon; // Use step-specific icon for pending
        return 'fa-hourglass-start'; // Waiting icon
    }
    
    const getIconColor = () => {
        if (status === 'pending') return 'text-sky-600';
        return 'text-white';
    }

    const getBgColor = () => {
        if (status === 'completed') return 'bg-teal-500';
        if (status === 'pending') return 'bg-sky-100 border-2 border-sky-500';
        return 'bg-gray-300';
    }
    
     const getTextColor = () => {
        if (status === 'completed') return 'text-teal-700';
        if (status === 'pending') return 'text-sky-700';
        return 'text-gray-500';
    }

    return (
        <div className="flex flex-col items-center text-center shrink-0">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ring-4 ring-offset-2 ring-white transition-all ${getBgColor()}`}>
                <i className={`fa-solid ${getIcon()} text-lg ${getIconColor()}`}></i>
            </div>
            <p className={`text-xs mt-2 w-28 font-semibold ${getTextColor()}`}>{title}</p>
        </div>
    );
};

const SignatureWorkflow: React.FC<{ status: YearlyStatus }> = ({ status }) => {
    const currentStatusIndex = statusOrder.indexOf(status);

    const getStepStatus = (stepIndex: number): StepStatus => {
        const stepCompletionStateIndex = stepIndex + 1; // Step 0 is complete when status is XML_CREATED (index 1)
        if (stepCompletionStateIndex <= currentStatusIndex) {
            return 'completed';
        }
        if (stepCompletionStateIndex === currentStatusIndex + 1) {
            return 'pending';
        }
        return 'waiting';
    };

    return (
        <div className="flex items-center w-full">
            {steps.map((step, index) => {
                const stepStatus = getStepStatus(index);
                const connectorIsActive = stepStatus === 'completed';

                return (
                    <React.Fragment key={index}>
                        <ProcessStep 
                            {...step} 
                            status={stepStatus}
                        />
                        {index < steps.length - 1 && (
                            <div className="flex-auto flex items-center mx-2">
                                <div className={`flex-grow h-1 transition-colors duration-500 ${connectorIsActive ? 'bg-teal-500' : 'bg-gray-300'}`}></div>
                                <div className={`w-0 h-0 transition-colors duration-500
                                    border-t-[6px] border-t-transparent 
                                    border-b-[6px] border-b-transparent 
                                    border-l-[8px] ${connectorIsActive ? 'border-l-teal-500' : 'border-l-gray-300'}`}>
                                </div>
                            </div>
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
};

const DigitalSignatures: React.FC<DigitalSignaturesProps> = ({ records, schoolYearFilter }) => {
  const [stageFilter, setStageFilter] = useState<'all' | 'Nhà trẻ' | 'Mẫu giáo'>('all');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [yearlyStatuses, setYearlyStatuses] = useState<YearlySignatureState>({
    '2024-2025': { status: 'TEACHER_SIGNED' }
  });
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>('clerk');

  const filteredRecordsByYearAndStage = useMemo(() => 
    records.filter(r => (schoolYearFilter === 'all' || r.schoolYear === schoolYearFilter) && (stageFilter === 'all' || r.preschoolStage === stageFilter)),
    [records, schoolYearFilter, stageFilter]
  );
  
  const uniqueClasses = useMemo(() => {
    const classes = new Set(filteredRecordsByYearAndStage.map(r => r.personalInfo.class).filter(Boolean));
    return Array.from(classes).sort((a: string, b: string) => a.localeCompare(b, 'vi'));
  }, [filteredRecordsByYearAndStage]);

  useEffect(() => {
    if (classFilter !== 'all' && !uniqueClasses.includes(classFilter)) {
        setClassFilter('all');
    }
  }, [uniqueClasses, classFilter]);
  
  const filteredRecords = useMemo(() => {
    return filteredRecordsByYearAndStage.filter(record => {
        return classFilter === 'all' || record.personalInfo.class === classFilter;
    });
  }, [filteredRecordsByYearAndStage, classFilter]);

  const schoolYears = useMemo(() => {
    const years = new Set(filteredRecords.map(r => r.schoolYear).filter(Boolean));
    return [...years].sort((a: string, b: string) => b.localeCompare(a));
  }, [filteredRecords]);

  const handleUpdateStatus = (year: string, nextStatus: YearlyStatus) => {
    setYearlyStatuses(prev => ({
      ...prev,
      [year]: { status: nextStatus }
    }));
  };
  
  const getActionInfo = (year: string, role: UserRole) => {
    const status = yearlyStatuses[year]?.status || 'NOT_CREATED';
    const totalStudents = filteredRecords.filter(r => r.schoolYear === year).length;

    switch (role) {
      case 'teacher':
        if (status === 'NOT_CREATED') {
          return {
            actionText: 'Tạo file XML', actionIcon: 'fa-file-code',
            actionHandler: () => handleUpdateStatus(year, 'XML_CREATED'), disabled: totalStudents === 0,
          };
        }
        if (status === 'XML_CREATED') {
          return {
            actionText: 'Giáo viên ký số', actionIcon: 'fa-signature',
            actionHandler: () => handleUpdateStatus(year, 'TEACHER_SIGNED'), disabled: false,
          };
        }
        return { actionText: 'Đang xử lý', actionIcon: 'fa-hourglass-half', actionHandler: () => {}, disabled: true };

      case 'principal':
        if (status === 'TEACHER_SIGNED') {
          return {
            actionText: 'Hiệu trưởng ký số', actionIcon: 'fa-user-tie',
            actionHandler: () => handleUpdateStatus(year, 'PRINCIPAL_SIGNED'), disabled: false,
          };
        }
        const principalActionText = status === 'COMPLETED' ? 'Đã hoàn tất' : 'Chờ các bước trước';
        return { actionText: principalActionText, actionIcon: 'fa-ban', actionHandler: () => {}, disabled: true };

      case 'clerk':
        if (status === 'PRINCIPAL_SIGNED') {
          return {
            actionText: 'Văn thư ký số', actionIcon: 'fa-stamp',
            actionHandler: () => handleUpdateStatus(year, 'COMPLETED'), disabled: false,
          };
        }
        const clerkActionText = status === 'COMPLETED' ? 'Đã hoàn tất' : 'Chờ các bước trước';
        return { actionText: clerkActionText, actionIcon: 'fa-ban', actionHandler: () => {}, disabled: true };

      default:
        return { actionText: 'N/A', actionIcon: 'fa-question-circle', actionHandler: () => {}, disabled: true };
    }
  };


  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-gray-800 shrink-0">Tạo file XML & Ký số theo năm học</h2>
        <div className="w-full sm:w-auto flex flex-wrap items-center gap-2">
           <select
                value={stageFilter}
                onChange={(e) => setStageFilter(e.target.value as any)}
                className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 bg-white"
            >
                <option value="all">Tất cả nhóm lớp</option>
                <option value="Nhà trẻ">Nhà trẻ</option>
                <option value="Mẫu giáo">Mẫu giáo</option>
            </select>
             <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 bg-white"
            >
                <option value="all">Tất cả lớp</option>
                {uniqueClasses.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
        </div>
      </div>

      <div className="flex items-center gap-4 p-4 bg-slate-100 rounded-lg mb-6 border border-slate-200">
          <span className="font-semibold text-gray-700 text-base">Xem với vai trò:</span>
          <div className="flex flex-wrap gap-2">
              {(Object.keys(roleConfig) as UserRole[]).map((role) => (
                  <button 
                    key={role} 
                    onClick={() => setCurrentUserRole(role)}
                    className={`px-4 py-2 text-sm font-semibold rounded-lg inline-flex items-center gap-2 border transition-all duration-200 ${
                        currentUserRole === role
                        ? 'bg-teal-600 text-white border-teal-700 shadow-md'
                        : 'bg-white text-gray-600 border-gray-300 hover:bg-teal-50 hover:text-teal-700 hover:border-teal-300'
                    }`}
                  >
                      <i className={`fa-solid ${roleConfig[role].icon}`}></i>
                      <span>{roleConfig[role].name}</span>
                  </button>
              ))}
          </div>
      </div>

      <div className="space-y-4">
            {schoolYears.length > 0 ? schoolYears.map((year) => {
                 const actionInfo = getActionInfo(year, currentUserRole);
                 const yearStatus = yearlyStatuses[year]?.status || 'NOT_CREATED';

                 return (
                    <div key={year} className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row items-center gap-4">
                        <div className="w-full md:w-1/6 text-center md:text-left">
                            <h3 className="text-xl font-bold text-gray-800">{year}</h3>
                        </div>
                        <div className="w-full md:flex-grow px-4">
                            <SignatureWorkflow status={yearStatus} />
                        </div>
                        <div className="w-full md:w-auto flex flex-col items-stretch gap-2 md:max-w-xs">
                            {yearStatus !== 'NOT_CREATED' && (
                                <div className="flex gap-2">
                                    <button 
                                        className="flex-1 px-4 py-2 text-sm font-semibold rounded-md shadow-sm transition-colors inline-flex items-center justify-center gap-2 bg-blue-600 text-white hover:bg-blue-700 whitespace-nowrap"
                                    >
                                        <i className="fa-solid fa-file-pdf"></i>
                                        <span>Xem PDF</span>
                                    </button>
                                    <button 
                                        className="flex-1 px-4 py-2 text-sm font-semibold rounded-md shadow-sm transition-colors inline-flex items-center justify-center gap-2 bg-green-600 text-white hover:bg-green-700 whitespace-nowrap"
                                    >
                                        <i className="fa-solid fa-file-code"></i>
                                        <span>Tải file XML</span>
                                    </button>
                                </div>
                            )}
                            <button 
                                onClick={actionInfo.actionHandler} 
                                disabled={actionInfo.disabled}
                                className={`w-full px-4 py-2 text-sm font-semibold rounded-md shadow-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap ${
                                    actionInfo.disabled 
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    : 'bg-teal-600 text-white hover:bg-teal-700'
                                }`}
                            >
                                <i className={`fa-solid ${actionInfo.actionIcon}`}></i>
                                <span>{actionInfo.actionText}</span>
                            </button>
                        </div>
                    </div>
                 )
            }) : (
                <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-lg">
                    <p>Không có dữ liệu cho năm học và bộ lọc đã chọn.</p>
                </div>
            )}
      </div>
    </div>
  );
};

export default DigitalSignatures;