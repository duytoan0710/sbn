

import React, { useState, useCallback, useMemo } from 'react';
import { ChildNgoanRecord } from './types';
import Header from './components/Header';
import StudentListView from './views/StudentListView';
import StudentDetailView from './views/StudentDetailView';
import DigitalSignatures from './views/DigitalSignatures';
import MainNavigation from './components/MainNavigation';

const createInitialRecord = (): Omit<ChildNgoanRecord, 'id' | 'recordId' | 'schoolYear' | 'preschoolStage' | 'personalInfo'> & { personalInfo: Omit<ChildNgoanRecord['personalInfo'], 'fullName' | 'dob' | 'gender' | 'school' | 'class'>} => {
  return {
    personalInfo: {
      photo: null,
      favoriteFoods: '',
      favoriteColors: '',
      favoriteToys: '',
      allergies: '',
      selfCareSkills: '',
    },
    familyInfo: {
      father: { fullName: '', occupation: '', educationLevel: '', phone: '', email: '', workplace: '' },
      mother: { fullName: '', occupation: '', educationLevel: '', phone: '', email: '', workplace: '' },
      birthOrder: '',
      numberOfFamilyMembers: '',
      familyPhoto: null
    },
    addressInfo: {
      permanentAddress: '',
      temporaryAddress: '',
      mainContactPhone: ''
    },
    teachers: [],
    weeklyAssessments: {},
    monthlyAssessments: {},
    endOfYearReview: {
      physical: { weight: '', height: '', healthStatus: '', grossMotorSkills: '', fineMotorSkills: '', routines: '' },
      cognitive: '', language: '', socialEmotional: '', aesthetic: '',
      teacherReview: '', teacherSignature: '', principalFeedback: '', principalSignature: ''
    }
  };
};

const demoData: ChildNgoanRecord[] = [
  {
    ...createInitialRecord(),
    id: '079200510001',
    recordId: 'SBN079200510001',
    schoolYear: '2024-2025',
    preschoolStage: 'Mẫu giáo',
    personalInfo: {
      ...createInitialRecord().personalInfo,
      fullName: 'NGUYỄN VĂN AN',
      dob: '2020-05-10',
      gender: 'Nam',
      school: 'Mầm non Họa Mi',
      class: 'Lá 1',
      photo: 'https://images.pexels.com/photos/4145146/pexels-photo-4145146.jpeg?auto=compress&cs=tinysrgb&w=400',
      favoriteFoods: 'Cơm, cháo, bánh mì',
      favoriteColors: 'Xanh, đỏ, vàng',
      favoriteToys: 'Xe hơi, búp bê, lego',
      allergies: 'Đậu phộng, tôm, cua',
      selfCareSkills: 'Tự xúc cơm, tự mặc quần áo, tự đánh răng',
    },
    familyInfo: {
        father: { fullName: 'Nguyễn Văn Ba', occupation: 'Kỹ sư', educationLevel: 'Đại học', phone: '0903123456', email: 'ba.nguyen@example.com', workplace: 'Công ty ABC' },
        mother: { fullName: 'Trần Thị Lan', occupation: 'Giáo viên', educationLevel: 'Đại học', phone: '0908765432', email: 'lan.tran@example.com', workplace: 'Trường tiểu học XYZ' },
        birthOrder: '1',
        numberOfFamilyMembers: '4',
        familyPhoto: null
    },
    addressInfo: {
        permanentAddress: '123 Đường ABC, Phường 1, Quận 1, TP. Hồ Chí Minh',
        temporaryAddress: '',
        mainContactPhone: '0908765432'
    },
    teachers: [
      {id: 't1', name: 'Nguyễn Thị Mai', phone: '0912345678', email: 'mai.nt@mamnonhoami.edu.vn'}
    ],
    weeklyAssessments: {
      9: [[], [], [], []], // September
    },
    monthlyAssessments: {
      9: {
        photo: null,
        teacherComment: 'An hăng hái phát biểu, có tiến bộ trong việc tập trung. Cần rèn thêm tính kiên nhẫn.',
        teacherSignature: 'Nguyễn Thị Mai',
        parentFeedback: 'Cảm ơn cô, gia đình sẽ phối hợp.',
        parentSignature: 'Trần Thị Lan'
      }
    },
    endOfYearReview: {
        physical: { weight: 18.5, height: 110, healthStatus: 'Bình thường', grossMotorSkills: 'Chạy nhảy nhanh nhẹn, phối hợp tốt.', fineMotorSkills: 'Cầm bút đúng cách, tô màu khá.', routines: 'Tự giác vệ sinh cá nhân.' },
        cognitive: 'Ham học hỏi, có khả năng đặt câu hỏi và tư duy logic tốt.',
        language: 'Phát âm rõ ràng, diễn đạt mạch lạc, vốn từ phong phú.',
        socialEmotional: 'Hòa đồng, biết chia sẻ với bạn. Đôi khi còn hiếu động.',
        aesthetic: 'Thích ca hát và vẽ, có năng khiếu.',
        teacherReview: 'An là một học sinh thông minh và năng động. Em đã có nhiều tiến bộ trong năm học vừa qua.',
        teacherSignature: '',
        principalFeedback: 'Nhà trường khen ngợi sự tiến bộ của em An.',
        principalSignature: ''
    }
  },
  {
    ...createInitialRecord(),
    id: '079210922002',
    recordId: 'SBN079210922002',
    schoolYear: '2024-2025',
    preschoolStage: 'Nhà trẻ',
    personalInfo: { 
      ...createInitialRecord().personalInfo,
      photo: 'https://images.pexels.com/photos/1015568/pexels-photo-1015568.jpeg?auto=compress&cs=tinysrgb&w=400',
      fullName: 'TRẦN THỊ BÌNH', dob: '2021-09-22', gender: 'Nữ', school: 'Mầm non Họa Mi', class: 'Chồi 2',
      favoriteFoods: 'Sữa, cháo, hoa quả nghiền',
      favoriteColors: 'Hồng, trắng',
      favoriteToys: 'Gấu bông, bóng',
      allergies: 'Không có',
      selfCareSkills: 'Đang tập cầm thìa',
    },
    familyInfo: {
        father: { fullName: 'Trần Văn Dũng', occupation: 'Bác sĩ', educationLevel: 'Đại học', phone: '0912987654', email: 'dung.tran@example.com', workplace: 'Bệnh viện Nhi Đồng' },
        mother: { fullName: 'Lê Thị Hoa', occupation: 'Nội trợ', educationLevel: 'Cao đẳng', phone: '0987123456', email: 'hoa.le@example.com', workplace: 'Tại nhà' },
        birthOrder: '2',
        numberOfFamilyMembers: '4',
        familyPhoto: null
    },
    addressInfo: {
        permanentAddress: '456 Đường XYZ, Phường 2, Quận 3, TP. Hồ Chí Minh',
        temporaryAddress: '456 Đường XYZ, Phường 2, Quận 3, TP. Hồ Chí Minh',
        mainContactPhone: '0987123456'
    },
    teachers: [
      {id: 't2', name: 'Trần Thu Cúc', phone: '0918765432', email: 'cuc.tt@mamnonhoami.edu.vn'}
    ],
    weeklyAssessments: {
      9: [[], [], [], []],
    },
    monthlyAssessments: {
      9: {
        photo: null,
        teacherComment: 'Bình ngoan, ăn ngủ tốt. Bé còn hơi nhút nhát, cần khuyến khích tham gia hoạt động chung.',
        teacherSignature: 'Trần Thu Cúc',
        parentFeedback: 'Gia đình sẽ động viên con nhiều hơn. Cảm ơn cô.',
        parentSignature: 'Lê Thị Hoa'
      }
    },
    endOfYearReview: {
        physical: { weight: 14.5, height: 95, healthStatus: 'Bình thường', grossMotorSkills: 'Đi lại vững, bắt đầu chạy.', fineMotorSkills: 'Cầm được thìa, bút sáp.', routines: 'Có nề nếp ăn ngủ.' },
        cognitive: 'Nhận biết được một số màu sắc, đồ vật quen thuộc.',
        language: 'Nói được các câu ngắn. Vốn từ đang phát triển.',
        socialEmotional: 'Chơi một mình nhiều hơn chơi với bạn. Hay quan sát.',
        aesthetic: 'Thích nghe nhạc và nhún nhảy theo.',
        teacherReview: 'Bình là một bé gái ngoan ngoãn. Bé cần được khuyến khích nhiều hơn để mạnh dạn thể hiện bản thân.',
        teacherSignature: '',
        principalFeedback: 'Nhà trường ghi nhận sự cố gắng của bé.',
        principalSignature: ''
    }
  },
  {
    ...createInitialRecord(),
    id: '079200612003',
    recordId: 'SBN079200612003',
    schoolYear: '2024-2025',
    preschoolStage: 'Mẫu giáo',
    personalInfo: {
      ...createInitialRecord().personalInfo,
      fullName: 'LÊ HOÀNG CƯỜNG',
      dob: '2020-06-12',
      gender: 'Nam',
      school: 'Mầm non Họa Mi',
      class: 'Lá 2',
      photo: 'https://images.pexels.com/photos/3933235/pexels-photo-3933235.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    teachers: [
      {id: 't1', name: 'Nguyễn Thị Mai', phone: '0912345678', email: 'mai.nt@mamnonhoami.edu.vn'}
    ],
  },
  {
    ...createInitialRecord(),
    id: '079210815004',
    recordId: '', // No record ID
    schoolYear: '2024-2025',
    preschoolStage: 'Nhà trẻ',
    personalInfo: {
      ...createInitialRecord().personalInfo,
      fullName: 'PHẠM THỊ DUNG',
      dob: '2021-08-15',
      gender: 'Nữ',
      school: 'Mầm non Họa Mi',
      class: 'Chồi 1',
      photo: 'https://images.pexels.com/photos/3995914/pexels-photo-3995914.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    teachers: [
      {id: 't2', name: 'Trần Thu Cúc', phone: '0918765432', email: 'cuc.tt@mamnonhoami.edu.vn'}
    ],
  },
  {
    ...createInitialRecord(),
    id: '079200401005',
    recordId: '', // No record ID
    schoolYear: '2024-2025',
    preschoolStage: 'Mẫu giáo',
    personalInfo: {
      ...createInitialRecord().personalInfo,
      fullName: 'HOÀNG MINH KHA',
      dob: '2020-04-01',
      gender: 'Nam',
      school: 'Mầm non Họa Mi',
      class: 'Lá 1',
      photo: 'https://images.pexels.com/photos/7940156/pexels-photo-7940156.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    teachers: [
      {id: 't1', name: 'Nguyễn Thị Mai', phone: '0912345678', email: 'mai.nt@mamnonhoami.edu.vn'}
    ],
  },
  {
    ...createInitialRecord(),
    id: '079211020006',
    recordId: 'SBN079211020006',
    schoolYear: '2024-2025',
    preschoolStage: 'Nhà trẻ',
    personalInfo: {
      ...createInitialRecord().personalInfo,
      fullName: 'ĐẶNG NGỌC LAN',
      dob: '2021-10-20',
      gender: 'Nữ',
      school: 'Mầm non Họa Mi',
      class: 'Chồi 2',
      photo: 'https://images.pexels.com/photos/5680034/pexels-photo-5680034.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    teachers: [
      {id: 't2', name: 'Trần Thu Cúc', phone: '0918765432', email: 'cuc.tt@mamnonhoami.edu.vn'}
    ],
  },
];


export type MainView = 'students' | 'signatures';

const App: React.FC = () => {
  const [healthRecords, setHealthRecords] = useState<ChildNgoanRecord[]>(demoData);
  const [mainView, setMainView] = useState<MainView>('students');
  const [currentView, setCurrentView] = useState<'list' | 'detail'>('list');
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);
  const [schoolYearFilter, setSchoolYearFilter] = useState('2024-2025');

  const uniqueSchoolYears = useMemo(() => {
    const years = new Set(healthRecords.map(r => r.schoolYear).filter(Boolean));
    return [...years].sort((a: string, b: string) => b.localeCompare(a));
  }, [healthRecords]);

  const handleSelectStudent = useCallback((id: string) => {
    setSelectedRecordId(id);
    setCurrentView('detail');
  }, []);

  const handleBackToList = useCallback(() => {
    setSelectedRecordId(null);
    setCurrentView('list');
  }, []);
  
  const handleGenerateRecordIds = useCallback((ids: string[]) => {
    setHealthRecords(prevRecords => {
      const recordsToUpdate = prevRecords.filter(r => ids.includes(r.id) && !r.recordId);
      if (recordsToUpdate.length === 0) return prevRecords;

      const updatedRecords = [...prevRecords];

      recordsToUpdate.forEach(recordToUpdate => {
        const newId = `SBN${recordToUpdate.id}`;
        
        const recordIndex = updatedRecords.findIndex(r => r.id === recordToUpdate.id);
        if (recordIndex !== -1) {
          updatedRecords[recordIndex] = { ...updatedRecords[recordIndex], recordId: newId };
        }
      });
      
      return updatedRecords;
    });
  }, []);

  const setCurrentlySelectedRecord = useCallback((updater: React.SetStateAction<ChildNgoanRecord>) => {
    setHealthRecords(prevRecords => 
      prevRecords.map(record => {
        if (record.id === selectedRecordId) {
          return typeof updater === 'function' ? updater(record) : updater;
        }
        return record;
      })
    );
  }, [selectedRecordId]);
  
  const handleNavigate = (view: MainView) => {
    setMainView(view);
    if (view !== 'students') {
        handleBackToList();
    }
  };
  
  const activeRecord = healthRecords.find(record => record.id === selectedRecordId);

  const renderMainView = () => {
    switch(mainView) {
        case 'students':
            return currentView === 'list' ? (
              <StudentListView
                records={healthRecords}
                onSelectStudent={handleSelectStudent}
                schoolYearFilter={schoolYearFilter}
                onGenerateRecordIds={handleGenerateRecordIds}
              />
            ) : activeRecord ? (
              <StudentDetailView
                record={activeRecord}
                setRecord={setCurrentlySelectedRecord}
                onBack={handleBackToList}
              />
            ) : (
               <div className="text-center py-10">
                  <h3 className="text-lg font-semibold">Lỗi: Không tìm thấy hồ sơ học sinh</h3>
                  <p className="text-gray-500">Vui lòng quay lại danh sách và thử lại.</p>
                  <button onClick={handleBackToList} className="mt-4 px-4 py-2 bg-teal-500 text-white rounded-md hover:bg-teal-600">
                    Trở về danh sách
                  </button>
               </div>
            );
        case 'signatures':
            return <DigitalSignatures 
                        records={healthRecords} 
                        schoolYearFilter={schoolYearFilter} 
                   />;
        default:
            return null;
    }
  }

  return (
    <div className="min-h-screen text-gray-800">
      <Header 
        selectedSchoolYear={schoolYearFilter}
        availableSchoolYears={uniqueSchoolYears}
        onSchoolYearChange={setSchoolYearFilter}
        onNavigate={handleNavigate}
      />
      <>
          <MainNavigation activeView={mainView} onNavigate={handleNavigate} />
          <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
              {renderMainView()}
          </main>
      </>
    </div>
  );
};

export default App;