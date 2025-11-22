import React, { useState, useRef, useEffect, useCallback } from 'react';

interface SignatureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (signature: string) => void;
}

const SignatureModal: React.FC<SignatureModalProps> = ({ isOpen, onClose, onSave }) => {
  const [activeTab, setActiveTab] = useState<'draw' | 'upload'>('draw');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const getCanvasContext = useCallback(() => {
    return canvasRef.current?.getContext('2d');
  }, []);

  useEffect(() => {
    if (isOpen && activeTab === 'draw') {
      const ctx = getCanvasContext();
      if (ctx) {
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    }
  }, [isOpen, activeTab, getCanvasContext]);
  
  const getPosition = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    const event = e.nativeEvent instanceof MouseEvent ? e.nativeEvent : e.nativeEvent.touches[0];
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }, []);

  const startDrawing = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    const ctx = getCanvasContext();
    if (!ctx) return;
    isDrawing.current = true;
    const { x, y } = getPosition(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  }, [getCanvasContext, getPosition]);

  const draw = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    if (!isDrawing.current) return;
    const ctx = getCanvasContext();
    if (!ctx) return;
    const { x, y } = getPosition(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  }, [getCanvasContext, getPosition]);

  const endDrawing = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    isDrawing.current = false;
  }, []);
  
  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };
  
  const handleSave = () => {
      if (activeTab === 'draw') {
          const canvas = canvasRef.current;
          if (canvas) {
              const dataUrl = canvas.toDataURL('image/png');
              onSave(dataUrl);
          }
      } else if (activeTab === 'upload' && uploadedImage) {
          onSave(uploadedImage);
      }
  };

  const resetState = useCallback(() => {
    clearCanvas();
    setUploadedImage(null);
    setActiveTab('draw');
  }, [clearCanvas]);
  
  const handleClose = () => {
      resetState();
      onClose();
  }
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4" onClick={handleClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
        <div className="p-4 border-b flex justify-between items-center">
            <h3 className="text-lg font-semibold">Tạo chữ ký</h3>
            <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
        </div>
        <div className="p-4">
            <div className="flex border-b mb-4">
                <button onClick={() => setActiveTab('draw')} className={`px-4 py-2 font-semibold ${activeTab === 'draw' ? 'border-b-2 border-teal-500 text-teal-600' : 'text-gray-500'}`}>Ký tay</button>
                <button onClick={() => setActiveTab('upload')} className={`px-4 py-2 font-semibold ${activeTab === 'upload' ? 'border-b-2 border-teal-500 text-teal-600' : 'text-gray-500'}`}>Tải ảnh</button>
            </div>
            
            {activeTab === 'draw' && (
                <canvas
                    ref={canvasRef}
                    width={480}
                    height={200}
                    className="border border-gray-300 rounded-md bg-gray-50 cursor-crosshair w-full"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={endDrawing}
                    onMouseLeave={endDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={endDrawing}
                />
            )}

            {activeTab === 'upload' && (
                <div className="flex flex-col items-center justify-center h-[200px] border border-gray-300 rounded-md bg-gray-50 p-4">
                    {uploadedImage ? (
                        <img src={uploadedImage} alt="Signature preview" className="max-h-full max-w-full object-contain" />
                    ) : (
                      <>
                        <label htmlFor="signature-upload" className="cursor-pointer bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
                            Chọn tệp ảnh
                        </label>
                        <input id="signature-upload" type="file" className="sr-only" onChange={handleFileUpload} accept="image/*" />
                        <p className="text-xs text-gray-500 mt-2">PNG, JPG</p>
                      </>
                    )}
                </div>
            )}
        </div>
        <div className="p-4 border-t flex justify-between">
            <div>
                {activeTab === 'draw' && <button onClick={clearCanvas} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 font-semibold">Xóa</button>}
                {activeTab === 'upload' && uploadedImage && <button onClick={() => setUploadedImage(null)} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 font-semibold">Xóa ảnh</button>}
            </div>
            <div className="flex gap-2">
                <button onClick={handleClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 font-semibold">Đóng</button>
                <button onClick={handleSave} className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 font-semibold">Lưu chữ ký</button>
            </div>
        </div>
      </div>
    </div>
  );
};

interface SignaturePadProps {
  label: string;
  signature: string | null;
  onSave: (signature: string) => void;
  onClear: () => void;
  containerClassName?: string;
}

const SignaturePad: React.FC<SignaturePadProps> = ({ label, signature, onSave, onClear, containerClassName = '' }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className={containerClassName}>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="w-full h-32 border border-dashed border-gray-300 rounded-md flex items-center justify-center p-2">
        {signature ? (
          <div className="relative group w-full h-full">
            <img src={signature} alt="Chữ ký" className="w-full h-full object-contain" />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
              <button onClick={onClear} className="text-white opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-full bg-black/50 hover:bg-red-500">
                  <i className="fa-solid fa-trash fa-lg"></i>
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 font-semibold"
          >
            <i className="fa-solid fa-signature mr-2"></i>
            Ký tên
          </button>
        )}
      </div>
      <SignatureModal
        isOpen={isModalOpen}
        onSave={(data) => { onSave(data); setIsModalOpen(false); }}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default SignaturePad;
