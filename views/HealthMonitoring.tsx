

import React, { useState } from 'react';
import type { ChildNgoanRecord, HealthStatus } from '../types';
import SignaturePad from '../components/SignaturePad';

interface EndOfYearReviewProps {
  record: ChildNgoanRecord;
  setRecord: React.Dispatch<React.SetStateAction<ChildNgoanRecord>>;
}

const FormSection: React.FC<{ title: string; number: number; children: React.ReactNode }> = ({ title, number, children }) => {
    const [isExpanded, setIsExpanded] = useState(false); // Collapsed by default

    return (
        <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
            <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex justify-between items-center text-left p-4 bg-teal-50 hover:bg-teal-100 transition-colors duration-200"
                aria-expanded={isExpanded}
            >
                <h3 className="text-lg font-semibold text-teal-800">
                    {number}. {title}
                </h3>
                <i className={`fa-solid fa-chevron-down text-teal-600 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}></i>
            </button>
            {isExpanded && (
                <div className="p-6 border-t border-gray-200">
                    <div className="space-y-4">
                        {children}
                    </div>
                </div>
            )}
        </div>
    );
};

const TextAreaInput: React.FC<{
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    placeholder?: string;
    name?: string;
    readOnly?: boolean;
}> = ({ label, value, onChange, placeholder, name, readOnly = false }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <textarea
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            name={name}
            rows={4}
            className={`block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm ${readOnly ? 'bg-gray-100' : ''}`}
            readOnly={readOnly}
        />
    </div>
);

const EndOfYearReview: React.FC<EndOfYearReviewProps> = ({ record, setRecord }) => {

  const handlePhysicalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setRecord(prev => ({
          ...prev,
          endOfYearReview: {
              ...prev.endOfYearReview,
              physical: { ...prev.endOfYearReview.physical, [name]: value }
          }
      }));
  };

  const handleHealthStatusChange = (status: HealthStatus) => {
      setRecord(prev => ({
          ...prev,
          endOfYearReview: {
              ...prev.endOfYearReview,
              physical: { ...prev.endOfYearReview.physical, healthStatus: status }
          }
      }));
  }

  const handleFieldChange = (field: 'cognitive' | 'language' | 'socialEmotional' | 'aesthetic' | 'teacherReview' | 'teacherSignature' | 'principalFeedback' | 'principalSignature', value: string) => {
    setRecord(prev => ({
      ...prev,
      endOfYearReview: {
        ...prev.endOfYearReview,
        [field]: value
      }
    }));
  };
  
  const healthStatuses: { id: HealthStatus, label: string }[] = [
      { id: 'Bình thường', label: 'Bình thường' },
      { id: 'SDD nhẹ cân', label: 'SDD nhẹ cân' },
      { id: 'SDD thể thấp còi', label: 'SDD thể thấp còi' },
      { id: 'Béo phì', label: 'Béo phì' },
  ];

  return (
    <div className="space-y-6 bg-gray-50 -m-6 p-6">
      <FormSection number={1} title="Phát triển thể chất">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cân nặng (kg)</label>
                <input type="number" name="weight" value={record.endOfYearReview.physical.weight} onChange={handlePhysicalChange} className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Chiều cao (cm)</label>
                <input type="number" name="height" value={record.endOfYearReview.physical.height} onChange={handlePhysicalChange} className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
            </div>
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sức khỏe</label>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
                {healthStatuses.map(status => (
                    <div key={status.id} className="flex items-center">
                        <input id={`health-${status.id}`} name="healthStatus" type="radio" checked={record.endOfYearReview.physical.healthStatus === status.id} onChange={() => handleHealthStatusChange(status.id)} className="h-4 w-4 text-teal-600 border-gray-300 focus:ring-teal-500" />
                        <label htmlFor={`health-${status.id}`} className="ml-2 block text-sm text-gray-900">{status.label}</label>
                    </div>
                ))}
            </div>
        </div>
        <TextAreaInput label="Vận động thô (đi, đứng, chạy, nhảy,...)" value={record.endOfYearReview.physical.grossMotorSkills} onChange={handlePhysicalChange} name="grossMotorSkills" />
        <TextAreaInput label="Vận động tinh (cầm, nắm, cắt, dán, tô, vẽ,...)" value={record.endOfYearReview.physical.fineMotorSkills} onChange={handlePhysicalChange} name="fineMotorSkills" />
        <TextAreaInput label="Nề nếp sinh hoạt (thói quen ăn, ngủ, vệ sinh)" value={record.endOfYearReview.physical.routines} onChange={handlePhysicalChange} name="routines" />
      </FormSection>

      <FormSection number={2} title="Phát triển nhận thức">
        <TextAreaInput label="Nhận xét (Ham hiểu biết, thích tìm tòi, khám phá, có một số hiểu biết sơ đẳng về con người, sự vật, hiện tượng xung quanh và làm quen với toán,...)" value={record.endOfYearReview.cognitive} onChange={e => handleFieldChange('cognitive', e.target.value)} />
      </FormSection>

      <FormSection number={3} title="Phát triển ngôn ngữ">
        <TextAreaInput label="Nhận xét (Nghe hiểu, phát âm, vốn từ, diễn đạt,...)" value={record.endOfYearReview.language} onChange={e => handleFieldChange('language', e.target.value)} />
      </FormSection>

      <FormSection number={4} title="Phát triển tình cảm và kĩ năng xã hội">
        <TextAreaInput label="Nhận xét (Mạnh dạn, tự tin, hợp tác, chia sẻ và thực hiện một số quy định trong sinh hoạt hàng ngày,...)" value={record.endOfYearReview.socialEmotional} onChange={e => handleFieldChange('socialEmotional', e.target.value)} />
      </FormSection>

      <FormSection number={5} title="Phát triển thẩm mĩ">
        <TextAreaInput label="Nhận xét (Khả năng cảm nhận và thể hiện cái đẹp,...)" value={record.endOfYearReview.aesthetic} onChange={e => handleFieldChange('aesthetic', e.target.value)} />
      </FormSection>
      
       <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Nhận xét và ý kiến</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                     <h4 className="text-md font-bold text-white bg-purple-600 -m-4 p-3 rounded-t-lg">Nhận xét của giáo viên phụ trách</h4>
                     <textarea
                        value={record.endOfYearReview.teacherReview}
                        onChange={e => handleFieldChange('teacherReview', e.target.value)}
                        rows={4}
                        placeholder="Nhận xét chung về sự phát triển của bé trong năm học..."
                        className="block w-full mt-4 px-3 py-2 border border-purple-200 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
                     />
                     <SignaturePad
                        label="Chữ ký của giáo viên"
                        signature={record.endOfYearReview.teacherSignature || null}
                        onSave={(signatureData) => handleFieldChange('teacherSignature', signatureData)}
                        onClear={() => handleFieldChange('teacherSignature', '')}
                        containerClassName="mt-2"
                     />
                </div>
                 <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                     <h4 className="text-md font-bold text-white bg-blue-600 -m-4 p-3 rounded-t-lg">Ý kiến của hiệu trưởng</h4>
                     <textarea
                        value={record.endOfYearReview.principalFeedback}
                        onChange={e => handleFieldChange('principalFeedback', e.target.value)}
                        rows={4}
                        placeholder="Ý kiến, đề nghị của hiệu trưởng..."
                        className="block w-full mt-4 px-3 py-2 border border-blue-200 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                     />
                     <SignaturePad
                        label="Chữ ký của hiệu trưởng"
                        signature={record.endOfYearReview.principalSignature || null}
                        onSave={(signatureData) => handleFieldChange('principalSignature', signatureData)}
                        onClear={() => handleFieldChange('principalSignature', '')}
                        containerClassName="mt-2"
                     />
                </div>
            </div>
       </div>
       
        <div className="flex justify-end gap-3 pt-4">
            <button className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-semibold">Đóng</button>
            <button className="px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 font-semibold shadow-sm">Lưu thay đổi</button>
        </div>

    </div>
  );
};

export default EndOfYearReview;