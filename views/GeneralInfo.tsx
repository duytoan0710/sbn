
import React, { useCallback, useState } from 'react';
import type { ChildNgoanRecord, ParentInfo } from '../types';
import InputGroup from '../components/InputGroup';

interface GeneralInfoProps {
  record: ChildNgoanRecord;
  setRecord: React.Dispatch<React.SetStateAction<ChildNgoanRecord>>;
}

const ImageUploader: React.FC<{
  label: string;
  photo: string | null;
  onPhotoChange: (base64: string) => void;
  width?: string;
  height?: string;
  isReadOnly?: boolean;
}> = ({ label, photo, onPhotoChange, width = 'w-56', height = 'h-56', isReadOnly = false }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onPhotoChange(reader.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div className={`${width} ${height} border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 overflow-hidden`}>
        {photo ? (
          <img src={photo} alt={label} className="w-full h-full object-cover" />
        ) : (
          <i className="fa-solid fa-camera text-gray-400 text-4xl"></i>
        )}
      </div>
      {!isReadOnly && (
        <label htmlFor={`photo-upload-${label}`} className="mt-3 cursor-pointer bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
          Tải ảnh
          <input id={`photo-upload-${label}`} type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
        </label>
      )}
    </div>
  );
};

const FormSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
    const [isExpanded, setIsExpanded] = useState(false); // Collapsed by default

    return (
        <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
            <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex justify-between items-center text-left p-4 bg-teal-50 hover:bg-teal-100 transition-colors duration-200"
                aria-expanded={isExpanded}
            >
                <h3 className="text-lg font-semibold text-teal-800">{title}</h3>
                <i className={`fa-solid fa-chevron-down text-teal-600 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}></i>
            </button>
            {isExpanded && (
                <div className="p-6 border-t border-gray-200">
                    {children}
                </div>
            )}
        </div>
    );
};

const GeneralInfo: React.FC<GeneralInfoProps> = ({ record, setRecord }) => {

  const formatDateForDisplay = (isoDate: string): string => {
    if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
        return isoDate;
    }
    const date = new Date(isoDate);
    if (isNaN(date.getTime())) return isoDate;
  
    const day = date.getUTCDate();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[date.getUTCMonth()];
    const year = date.getUTCFullYear();
  
    return `${String(day).padStart(2, '0')}-${month}-${year}`;
  };

  const handlePersonalInfoChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setRecord(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [name]: value } }));
  }, [setRecord]);
  
  const handleFamilyInfoChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setRecord(prev => ({ ...prev, familyInfo: { ...prev.familyInfo, [name]: value } }));
  }, [setRecord]);

  const handleParentInfoChange = useCallback((e: React.ChangeEvent<HTMLInputElement>, parent: 'father' | 'mother') => {
    const { name, value } = e.target;
    setRecord(prev => ({ 
        ...prev, 
        familyInfo: { 
            ...prev.familyInfo, 
            [parent]: { ...prev.familyInfo[parent], [name]: value }
        } 
    }));
  }, [setRecord]);

  const handleAddressInfoChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setRecord(prev => ({ ...prev, addressInfo: { ...prev.addressInfo, [name]: value } }));
  }, [setRecord]);

  const handlePhotoChange = (field: 'child' | 'family', base64: string) => {
    if (field === 'child') {
        setRecord(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, photo: base64 } }));
    } else {
        setRecord(prev => ({ ...prev, familyInfo: { ...prev.familyInfo, familyPhoto: base64 } }));
    }
  }

  const ParentForm: React.FC<{ parent: 'father' | 'mother', data: ParentInfo }> = ({ parent, data }) => {
      const title = parent === 'father' ? 'Thông tin cha' : 'Thông tin mẹ';
      return (
          <div>
              <h4 className="text-md font-semibold text-gray-700 mb-4">{title}</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <InputGroup label="Họ và tên" id={`${parent}_fullName`} name="fullName" value={data.fullName} onChange={(e) => handleParentInfoChange(e, parent)} readOnly />
                <InputGroup label="Nghề nghiệp" id={`${parent}_occupation`} name="occupation" value={data.occupation} onChange={(e) => handleParentInfoChange(e, parent)} readOnly />
                <InputGroup label="Trình độ học vấn" id={`${parent}_educationLevel`} name="educationLevel" value={data.educationLevel} onChange={(e) => handleParentInfoChange(e, parent)} readOnly />
                <InputGroup label="Số điện thoại" id={`${parent}_phone`} name="phone" value={data.phone} onChange={(e) => handleParentInfoChange(e, parent)} readOnly />
                <InputGroup label="Email" id={`${parent}_email`} name="email" value={data.email} onChange={(e) => handleParentInfoChange(e, parent)} placeholder="(không bắt buộc)" readOnly />
                <InputGroup label="Nơi công tác" id={`${parent}_workplace`} name="workplace" value={data.workplace} onChange={(e) => handleParentInfoChange(e, parent)} readOnly />
              </div>
          </div>
      )
  }

  return (
    <div className="space-y-6 bg-gray-50 -m-6 p-6">
        <FormSection title="Thông tin cơ bản của bé">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 grid grid-cols-1 gap-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <InputGroup label="Họ và tên" id="fullName" name="fullName" value={record.personalInfo.fullName} onChange={handlePersonalInfoChange} readOnly />
                      <InputGroup 
                        label="Ngày sinh" 
                        id="dob" 
                        name="dob" 
                        type="text" 
                        value={formatDateForDisplay(record.personalInfo.dob)} 
                        onChange={handlePersonalInfoChange} 
                        readOnly 
                        icon="fa-solid fa-calendar-days"
                      />
                    </div>
                    <InputGroup label="Món ăn yêu thích" id="favoriteFoods" name="favoriteFoods" value={record.personalInfo.favoriteFoods} onChange={handlePersonalInfoChange} placeholder="Ví dụ: Cơm, cháo, bánh mì..." />
                    <InputGroup label="Màu sắc yêu thích" id="favoriteColors" name="favoriteColors" value={record.personalInfo.favoriteColors} onChange={handlePersonalInfoChange} placeholder="Ví dụ: Xanh, đỏ, vàng..." />
                    <InputGroup label="Đồ chơi yêu thích" id="favoriteToys" name="favoriteToys" value={record.personalInfo.favoriteToys} onChange={handlePersonalInfoChange} placeholder="Ví dụ: Xe hơi, búp bê, lego..." />
                    <InputGroup label="Thức ăn bé dị ứng" id="allergies" name="allergies" value={record.personalInfo.allergies} onChange={handlePersonalInfoChange} placeholder="Ví dụ: Đậu phộng, tôm, cua..." />
                    <textarea name="selfCareSkills" value={record.personalInfo.selfCareSkills} onChange={handlePersonalInfoChange} placeholder="Ví dụ: Tự xúc cơm, tự mặc quần áo, tự đánh răng..." rows={3} className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                </div>
                <div className="flex justify-center items-start">
                    <ImageUploader label="Hình của bé" photo={record.personalInfo.photo} onPhotoChange={(b64) => handlePhotoChange('child', b64)} />
                </div>
            </div>
        </FormSection>

        <FormSection title="Thông tin gia đình">
            <div className="flex flex-wrap items-start justify-center md:justify-start gap-8">
                <div className="w-full md:w-auto md:flex-grow grid grid-cols-1 gap-4 md:max-w-md">
                    <InputGroup label="Gia đình có bao nhiêu người?" id="numberOfFamilyMembers" name="numberOfFamilyMembers" value={record.familyInfo.numberOfFamilyMembers} onChange={handleFamilyInfoChange} placeholder="Ví dụ: 4" type="number" />
                    <InputGroup label="Bé là con thứ mấy?" id="birthOrder" name="birthOrder" value={record.familyInfo.birthOrder} onChange={handleFamilyInfoChange} placeholder="Ví dụ: 1" type="number" />
                </div>
                <div className="flex-shrink-0">
                    <ImageUploader label="Hình gia đình" photo={record.familyInfo.familyPhoto} onPhotoChange={(b64) => handlePhotoChange('family', b64)} width="w-80" height="h-80" />
                </div>
            </div>
        </FormSection>

        <FormSection title="Thông tin chi tiết gia đình">
            <div className="space-y-8">
                <ParentForm parent="mother" data={record.familyInfo.mother}/>
                <ParentForm parent="father" data={record.familyInfo.father}/>
            </div>
        </FormSection>
        
        <FormSection title="Thông tin địa chỉ">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="sm:col-span-2">
                    <label htmlFor="permanentAddress" className="block text-sm font-medium text-gray-700 mb-1">Nơi ở thường trú</label>
                    <textarea id="permanentAddress" name="permanentAddress" value={record.addressInfo.permanentAddress} onChange={handleAddressInfoChange} rows={3} readOnly className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm bg-gray-100 text-gray-600 cursor-not-allowed" />
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="temporaryAddress" className="block text-sm font-medium text-gray-700 mb-1">Nơi ở tạm trú (nếu có)</label>
                    <textarea id="temporaryAddress" name="temporaryAddress" value={record.addressInfo.temporaryAddress} onChange={handleAddressInfoChange} rows={3} readOnly className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm bg-gray-100 text-gray-600 cursor-not-allowed" />
                </div>
                 <div className="sm:col-span-2">
                    <InputGroup label="Số điện thoại liên hệ chính" id="mainContactPhone" name="mainContactPhone" value={record.addressInfo.mainContactPhone} onChange={handleAddressInfoChange} />
                </div>
             </div>
        </FormSection>

        <div className="flex justify-end gap-3 pt-4">
            <button className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-semibold">Đóng</button>
            <button className="px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 font-semibold shadow-sm">Lưu thay đổi</button>
        </div>
    </div>
  );
};

export default GeneralInfo;
