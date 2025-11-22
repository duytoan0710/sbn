
import React, { useState, useCallback } from 'react';
import type { ChildNgoanRecord } from '../types';
import ParentDetailView from './ParentDetailView';

interface ParentViewProps {
  records: ChildNgoanRecord[];
  setRecords: React.Dispatch<React.SetStateAction<ChildNgoanRecord[]>>;
}

const ParentView: React.FC<ParentViewProps> = ({ records, setRecords }) => {
  const childrenWithRecords = records.filter(r => r.recordId);
  const [selectedChildId, setSelectedChildId] = useState<string | null>(
    childrenWithRecords.length > 0 ? childrenWithRecords[0].id : null
  );
  const [viewMode, setViewMode] = useState<'mobile' | 'web'>('mobile');

  const handleUpdateRecord = useCallback((updater: React.SetStateAction<ChildNgoanRecord>) => {
    if (!selectedChildId) return;
    setRecords(prevRecords =>
      prevRecords.map(record => {
        if (record.id === selectedChildId) {
          return typeof updater === 'function' ? updater(record) : updater;
        }
        return record;
      })
    );
  }, [selectedChildId, setRecords]);
  
  const selectedChild = childrenWithRecords.find(r => r.id === selectedChildId);

  const renderContent = () => {
    if (selectedChild) {
      return (
        <ParentDetailView
          record={selectedChild}
          setRecord={handleUpdateRecord}
          allChildren={childrenWithRecords}
          onSelectChild={setSelectedChildId}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />
      );
    }
    
    return (
      <div className="p-4">
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm">
           <p className="text-center text-gray-500 py-10">Hiện chưa có hồ sơ Sổ bé ngoan nào được cấp.</p>
        </div>
      </div>
    );
  };
  
  if (viewMode === 'mobile') {
      return (
          <div className="flex justify-center items-start py-8 bg-gray-100 min-h-full">
              <div className="w-[390px] h-[844px] bg-black rounded-[54px] p-4 shadow-2xl flex flex-col">
                  <div className="w-full h-full bg-cyan-50 rounded-[34px] overflow-hidden">
                      {renderContent()}
                  </div>
              </div>
          </div>
      )
  }

  return <div className="max-w-7xl mx-auto">{renderContent()}</div>;
};

export default ParentView;
