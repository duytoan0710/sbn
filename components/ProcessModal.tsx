
import React from 'react';
import { MainView } from '../App';

interface ProcessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: MainView) => void;
}

const Step: React.FC<{ icon: string; title: string; description: string; buttonText: string; onAction: () => void; isFinal?: boolean; }> = ({ icon, title, description, buttonText, onAction, isFinal = false }) => {
  return (
    <div className="flex">
      <div className="flex flex-col items-center mr-6">
        <div className="flex-shrink-0">
          <div className="flex items-center justify-center w-12 h-12 border-2 border-teal-500 bg-teal-50 rounded-full">
            <i className={`fa-solid ${icon} text-teal-600 text-xl`}></i>
          </div>
        </div>
        {!isFinal && <div className="w-px h-full bg-teal-200 mt-2"></div>}
      </div>
      <div className="pb-10 pt-1 w-full">
        <p className="mb-2 text-xl font-bold text-gray-800">{title}</p>
        <p className="text-gray-600 mb-4">{description}</p>
        <button onClick={onAction} className="px-4 py-2 text-sm font-semibold text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors inline-flex items-center gap-2 shadow-sm">
            <span>{buttonText}</span>
            <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
};

const SubStep: React.FC<{ title: string; description: string; onAction: () => void; buttonText: string }> = ({ title, description, onAction, buttonText }) => (
    <div className="relative pl-8 mb-6 last:mb-0">
        <div className="absolute left-0 top-1.5 w-4 h-4 bg-white border-2 border-teal-400 rounded-full"></div>
        <p className="font-semibold text-gray-700">{title}</p>
        <p className="text-sm text-gray-600 my-1">{description}</p>
        <button onClick={onAction} className="text-sm font-semibold text-teal-600 hover:text-teal-800">
            {buttonText} &rarr;
        </button>
    </div>
);

const ProcessModal: React.FC<ProcessModalProps> = ({ isOpen, onClose, onNavigate }) => {
  if (!isOpen) return null;

  const handleNavigation = (view: MainView) => {
    onNavigate(view);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4" aria-modal="true" role="dialog">
      <div className="bg-slate-50 rounded-lg shadow-xl w-full max-w-3xl transform transition-all h-[90vh] flex flex-col">
        <div className="flex justify-between items-center border-b p-4 bg-white rounded-t-lg">
          <h3 className="text-2xl font-bold text-teal-700 flex items-center gap-3">
            <i className="fa-solid fa-sitemap"></i>
            Quy trình Quản lý Sổ bé ngoan
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors text-2xl" aria-label="Đóng">&times;</button>
        </div>
        <div className="p-8 overflow-y-auto">
          <Step 
            icon="fa-id-card"
            title="Bước 1: Cấp mã số Sổ bé ngoan"
            description="Tạo và cấp mã số định danh cho Sổ bé ngoan của từng học sinh để bắt đầu theo dõi."
            buttonText="Tới danh sách học sinh"
            onAction={() => handleNavigation('students')}
          />
          <div className="flex">
            <div className="flex flex-col items-center mr-6">
                <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 h-12 border-2 border-teal-500 bg-teal-50 rounded-full">
                        <i className="fa-solid fa-list-check text-teal-600 text-xl"></i>
                    </div>
                </div>
            </div>
            <div className="pb-10 pt-1 w-full">
                <p className="mb-2 text-xl font-bold text-gray-800">Bước 2: Ghi nhận, đánh giá và ký số</p>
                <p className="text-gray-600 mb-6">Thực hiện các nghiệp vụ theo dõi, đánh giá và hoàn tất hồ sơ Sổ bé ngoan trong suốt năm học.</p>
                <div className="relative pl-4 border-l-2 border-teal-200">
                    <SubStep 
                        title="Đánh giá định kỳ (Hàng tuần/tháng)"
                        description="Giáo viên cập nhật hình ảnh, viết nhận xét về sự tiến bộ của trẻ. Phụ huynh xem và phản hồi trực tiếp."
                        buttonText="Tới danh sách học sinh"
                        onAction={() => handleNavigation('students')}
                    />
                    <SubStep 
                        title="Đánh giá tổng kết cuối năm"
                        description="Giáo viên và Ban Giám hiệu nhà trường đưa ra nhận xét toàn diện về sự phát triển của trẻ."
                        buttonText="Tới danh sách học sinh"
                        onAction={() => handleNavigation('students')}
                    />
                    <SubStep 
                        title="Hoàn tất & Ký số theo năm học"
                        description="Thực hiện quy trình ký số điện tử để hoàn tất và lưu trữ hồ sơ cho toàn bộ học sinh theo từng năm học."
                        buttonText="Tới trang Nhận xét & Ký sổ"
                        onAction={() => handleNavigation('signatures')}
                    />
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessModal;
