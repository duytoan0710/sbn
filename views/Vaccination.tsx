import React, { useState } from 'react';
import type { ChildNgoanRecord } from '../types';

interface PeriodicAssessmentsProps {
  record: ChildNgoanRecord;
  setRecord: React.Dispatch<React.SetStateAction<ChildNgoanRecord>>;
}

const ImageUploader: React.FC<{
  photo: string | null;
  onPhotoChange: (base64: string | null) => void;
  aspectRatio?: string;
  isReadOnly?: boolean;
}> = ({ photo, onPhotoChange, aspectRatio = 'aspect-video', isReadOnly = false }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isReadOnly || !e.target.files || !e.target.files[0]) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      onPhotoChange(reader.result as string);
    };
    reader.readAsDataURL(e.target.files[0]);
  };

  const handleRemove = (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
      onPhotoChange(null);
  }

  return (
    <div className={`relative w-full ${aspectRatio} border-2 border-dashed rounded-lg flex flex-col items-center justify-center transition-colors overflow-hidden ${isReadOnly ? 'border-gray-300 bg-gray-50' : 'border-pink-300 bg-pink-50 text-pink-500 hover:bg-pink-100 hover:border-pink-400 cursor-pointer'}`}>
      {photo ? (
        <>
            <img src={photo} alt="Uploaded assessment" className="w-full h-full object-contain" />
            {!isReadOnly && (
                <button onClick={handleRemove} className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md text-red-500 hover:bg-red-100">
                    <i className="fa-solid fa-trash"></i>
                </button>
            )}
        </>
      ) : (
        <>
          {isReadOnly ? (
             <span className="text-sm text-gray-500">Chưa có ảnh</span>
          ) : (
            <>
              <i className="fa-solid fa-cloud-arrow-up text-3xl"></i>
              <span className="mt-2 text-sm font-semibold">Click để tải ảnh</span>
              <span className="text-xs">PNG, JPG</span>
            </>
          )}
        </>
      )}
      {!isReadOnly && <input type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />}
    </div>
  );
};

const WeeklyImageUploader: React.FC<{
  photos: string[];
  onPhotosChange: (photos: string[]) => void;
  isReadOnly?: boolean;
}> = ({ photos, onPhotosChange, isReadOnly = false }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isReadOnly || !e.target.files || e.target.files.length === 0) return;
    
    const files = Array.from(e.target.files);
    // FIX: Explicitly type the 'file' parameter to resolve 'unknown' type error.
    const newPhotosPromises = files.map((file: File) => {
      return new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve(reader.result as string);
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    });

    Promise.all(newPhotosPromises).then(newBase64Photos => {
        onPhotosChange([...photos, ...newBase64Photos]);
    }).catch(error => {
        console.error("Error reading files:", error);
    });
  };

  const handleRemove = (e: React.MouseEvent, indexToRemove: number) => {
      e.stopPropagation();
      e.preventDefault();
      onPhotosChange(photos.filter((_, index) => index !== indexToRemove));
  }

  if (isReadOnly) {
      if (photos.length === 0) {
          return (
              <div className="w-full aspect-video border-2 border-dashed rounded-lg flex flex-col items-center justify-center border-gray-300 bg-gray-50">
                  <span className="text-sm text-gray-500">Chưa có ảnh</span>
              </div>
          );
      }
      return (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {photos.map((photo, index) => (
                  <div key={index} className="relative aspect-square border rounded-lg overflow-hidden shadow-sm">
                      <img src={photo} alt={`Uploaded assessment ${index + 1}`} className="w-full h-full object-cover" />
                  </div>
              ))}
          </div>
      );
  }

  // --- Editable mode ---
  
  if (photos.length === 0) {
    return (
        <label className="relative w-full aspect-[4/3] border-2 border-dashed rounded-lg flex flex-col items-center justify-center p-4 text-center transition-colors border-pink-300 bg-pink-50 text-pink-500 hover:bg-pink-100 hover:border-pink-400 cursor-pointer">
            <i className="fa-solid fa-cloud-arrow-up text-4xl mb-3"></i>
            <span className="text-base font-semibold">Click để tải ảnh</span>
            <span className="text-sm font-medium text-pink-400">(Phiếu bé ngoan,...)</span>
            <span className="text-xs text-gray-500 mt-1">PNG, JPG</span>
            <input type="file" multiple className="sr-only" onChange={handleFileChange} accept="image/*" />
        </label>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
      {photos.map((photo, index) => (
        <div key={index} className="relative aspect-square border rounded-lg overflow-hidden group shadow-sm">
          <img src={photo} alt={`Uploaded assessment ${index + 1}`} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
            <button onClick={(e) => handleRemove(e, index)} className="text-white opacity-0 group-hover:opacity-100 transition-opacity transform scale-75 group-hover:scale-100 p-2 rounded-full bg-black/50 hover:bg-red-500">
                <i className="fa-solid fa-trash fa-lg"></i>
            </button>
          </div>
        </div>
      ))}
      <label className="relative aspect-square border-2 border-dashed rounded-lg flex flex-col items-center justify-center transition-colors border-pink-300 bg-pink-50 text-pink-500 hover:bg-pink-100 hover:border-pink-400 cursor-pointer">
          <i className="fa-solid fa-plus text-2xl"></i>
          <span className="mt-1 text-xs font-semibold text-center px-1">Thêm ảnh</span>
          <input type="file" multiple className="sr-only" onChange={handleFileChange} accept="image/*" />
      </label>
    </div>
  );
};


const PeriodicAssessments: React.FC<PeriodicAssessmentsProps> = ({ record, setRecord }) => {
  const [activeTab, setActiveTab] = useState<'weekly' | 'monthly'>('weekly');
  const [selectedMonth, setSelectedMonth] = useState<number>(9); // Default to September

  const handleWeeklyPhotoChange = (weekIndex: number, newPhotos: string[]) => {
    setRecord(prev => {
        const newAssessments = { ...prev.weeklyAssessments };
        if (!newAssessments[selectedMonth]) {
            newAssessments[selectedMonth] = [[], [], [], []];
        }
        newAssessments[selectedMonth][weekIndex] = newPhotos;
        return { ...prev, weeklyAssessments: newAssessments };
    });
  };

  const handleMonthlyChange = (field: string, value: any) => {
      setRecord(prev => {
          const newAssessments = { ...prev.monthlyAssessments };
          if (!newAssessments[selectedMonth]) {
              newAssessments[selectedMonth] = { photo: null, teacherComment: '', teacherSignature: '', parentFeedback: '', parentSignature: '' };
          }
          (newAssessments[selectedMonth] as any)[field] = value;
          return { ...prev, monthlyAssessments: newAssessments };
      })
  }
  
  const currentWeeklyPhotos = record.weeklyAssessments[selectedMonth] || [[], [], [], []];
  const currentMonthlyData = record.monthlyAssessments[selectedMonth] || { photo: null, teacherComment: '', teacherSignature: '', parentFeedback: '', parentSignature: '' };

  const renderWeeklyView = () => (
    <>
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-6">
        <label htmlFor="month-select-weekly" className="block text-sm font-medium text-gray-700 mb-1">Chọn tháng</label>
        <select id="month-select-weekly" value={selectedMonth} onChange={e => setSelectedMonth(Number(e.target.value))} className="w-full md:w-1/3 p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500">
          {Array.from({ length: 10 }, (_, i) => (8 + i) % 12 + 1).map((m) => (
              <option key={m} value={m}>Tháng {m}</option>
          ))}
        </select>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Đánh giá theo tuần - Tháng {selectedMonth}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
            {Array.from({length: 4}).map((_, index) => (
                <div key={index}>
                    <h4 className="font-semibold mb-2">Tuần {index + 1}</h4>
                    <WeeklyImageUploader 
                        photos={currentWeeklyPhotos[index] || []} 
                        onPhotosChange={(photos) => handleWeeklyPhotoChange(index, photos)} 
                    />
                </div>
            ))}
        </div>
      </div>
    </>
  );

  const renderMonthlyView = () => (
    <>
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-6">
        <label htmlFor="month-select-monthly" className="block text-sm font-medium text-gray-700 mb-1">Chọn tháng</label>
        <select id="month-select-monthly" value={selectedMonth} onChange={e => setSelectedMonth(Number(e.target.value))} className="w-full md:w-1/3 p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500">
          {Array.from({ length: 10 }, (_, i) => (8 + i) % 12 + 1).map((m) => (
              <option key={m} value={m}>Tháng {m}</option>
          ))}
        </select>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 space-y-6">
        <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Ảnh đánh giá - Tháng {selectedMonth}</h3>
            <ImageUploader photo={currentMonthlyData.photo} onPhotoChange={(b64) => handleMonthlyChange('photo', b64)} aspectRatio="aspect-[2/1]" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="text-md font-bold text-white bg-red-500 -m-4 p-3 rounded-t-lg flex items-center gap-2">
                    <i className="fa-solid fa-user-graduate"></i>
                    Nhận xét của giáo viên
                </h4>
                <textarea 
                    value={currentMonthlyData.teacherComment} 
                    onChange={e => handleMonthlyChange('teacherComment', e.target.value)}
                    rows={5} 
                    className="w-full mt-4 p-2 border border-red-200 rounded-md focus:ring-red-400 focus:border-red-400" 
                    placeholder="Nhận xét của giáo viên..."
                ></textarea>
                <input 
                    type="text" 
                    value={currentMonthlyData.teacherSignature} 
                    onChange={e => handleMonthlyChange('teacherSignature', e.target.value)}
                    placeholder="Kí tên" 
                    className="w-full mt-2 p-2 border border-red-200 rounded-md text-center"
                />
            </div>
             <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="text-md font-bold text-white bg-red-500 -m-4 p-3 rounded-t-lg flex items-center gap-2">
                    <i className="fa-solid fa-users"></i>
                    Ý kiến của gia đình
                </h4>
                <textarea 
                    value={currentMonthlyData.parentFeedback} 
                    onChange={e => handleMonthlyChange('parentFeedback', e.target.value)}
                    rows={5} 
                    className="w-full mt-4 p-2 border border-red-200 rounded-md focus:ring-red-400 focus:border-red-400 bg-gray-100" 
                    placeholder="Ý kiến của gia đình..."
                    readOnly={true}
                ></textarea>
                <input 
                    type="text" 
                    value={currentMonthlyData.parentSignature} 
                    onChange={e => handleMonthlyChange('parentSignature', e.target.value)}
                    placeholder="Phụ huynh kí tên" 
                    className="w-full mt-2 p-2 border border-red-200 rounded-md text-center bg-gray-100"
                    readOnly={true}
                />
            </div>
        </div>
    </div>
    </>
  );

  return (
    <section className="bg-gray-50 -m-6 p-6">
      <div className="flex justify-center mb-6">
        <div className="bg-white p-1 rounded-lg shadow-md border">
            <button 
                onClick={() => setActiveTab('weekly')} 
                className={`px-6 py-2 rounded-md font-semibold transition-colors ${activeTab === 'weekly' ? 'bg-teal-600 text-white' : 'text-gray-600'}`}
            >
                <i className="fa-solid fa-calendar-week mr-2"></i>
                Theo tuần
            </button>
            <button 
                onClick={() => setActiveTab('monthly')} 
                className={`px-6 py-2 rounded-md font-semibold transition-colors ${activeTab === 'monthly' ? 'bg-teal-600 text-white' : 'text-gray-600'}`}
            >
                <i className="fa-solid fa-calendar-alt mr-2"></i>
                Theo tháng
            </button>
        </div>
      </div>

      {activeTab === 'weekly' ? renderWeeklyView() : renderMonthlyView()}

      <div className="flex justify-end gap-3 pt-6">
          <button className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-semibold">Đóng</button>
          <button className="px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 font-semibold shadow-sm">Lưu thay đổi</button>
      </div>
    </section>
  );
};

export default PeriodicAssessments;