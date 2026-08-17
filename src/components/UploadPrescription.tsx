import React, { useState, useRef } from 'react';
import { Camera, Upload, CheckCircle2, FileText, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function UploadPrescription() {
  const [image, setImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setIsSuccess(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    if (!image) return;
    setIsUploading(true);
    
    try {
      const response = await fetch('/api/upload-prescription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image })
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to upload');
      
      setIsSuccess(true);
    } catch (error) {
      console.error(error);
      alert('Failed to upload prescription. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const clearImage = () => {
    setImage(null);
    setIsSuccess(false);
    if (cameraInputRef.current) cameraInputRef.current.value = '';
    if (galleryInputRef.current) galleryInputRef.current.value = '';
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="bg-emerald-50 rounded-2xl border border-emerald-100 p-6 sm:p-8 flex flex-col md:flex-row items-center gap-8 shadow-sm">
        
        {/* Information Side */}
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center justify-center p-3 bg-emerald-100 text-emerald-600 rounded-xl mb-4">
            <FileText className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-emerald-950 mb-2">
            Order with Prescription
          </h2>
          <p className="text-emerald-800/80 mb-6 max-w-md mx-auto md:mx-0">
            Have a doctor's note? Upload a picture of your prescription and we will arrange the medicines for you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <input 
              type="file" 
              accept="image/*" 
              capture="environment"
              className="hidden" 
              ref={cameraInputRef}
              onChange={handleFileChange}
            />
            <button 
              onClick={() => cameraInputRef.current?.click()}
              className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-xl transition-colors shadow-md active:scale-95"
            >
              <Camera className="w-5 h-5" />
              Take Photo
            </button>

            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={galleryInputRef}
              onChange={handleFileChange}
            />
            <button 
              onClick={() => galleryInputRef.current?.click()}
              className="flex items-center justify-center gap-2 bg-white hover:bg-emerald-100 border border-emerald-200 text-emerald-700 font-bold py-3 px-6 rounded-xl transition-colors shadow-sm active:scale-95"
            >
              <Upload className="w-5 h-5" />
              Upload Gallery
            </button>
          </div>
        </div>

        {/* Preview Side */}
        <div className="w-full md:w-1/3 flex justify-center md:justify-end">
          <AnimatePresence mode="wait">
            {!image ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full max-w-xs aspect-[3/4] border-2 border-dashed border-emerald-200 rounded-2xl flex flex-col items-center justify-center text-emerald-500/60 bg-white/50"
              >
                <FileText className="w-12 h-12 mb-3 opacity-50" />
                <span className="text-sm font-medium">No prescription uploaded</span>
              </motion.div>
            ) : (
              <motion.div 
                key="preview"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full max-w-xs relative bg-white p-2 rounded-2xl border border-slate-200 shadow-lg"
              >
                <button 
                  onClick={clearImage}
                  className="absolute -top-3 -right-3 bg-red-500 text-white p-1.5 rounded-full hover:bg-red-600 transition-colors z-10 shadow-md"
                >
                  <X className="w-4 h-4" />
                </button>
                
                <div className="aspect-[3/4] rounded-xl overflow-hidden bg-slate-100 relative">
                  <img 
                    src={image || undefined} 
                    alt="Prescription Preview" 
                    className="w-full h-full object-cover"
                  />
                  {isSuccess && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-blue-900/60 flex flex-col items-center justify-center text-white backdrop-blur-sm p-4 text-center"
                    >
                      <CheckCircle2 className="w-12 h-12 text-blue-400 mb-2" />
                      <span className="font-bold">Prescription Uploaded — Pending Verification</span>
                    </motion.div>
                  )}
                </div>

                {!isSuccess && (
                  <button 
                    onClick={handleUpload}
                    disabled={isUploading}
                    className="w-full mt-3 bg-emerald-950 hover:bg-emerald-900 disabled:bg-slate-300 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors active:scale-95"
                  >
                    {isUploading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Continue <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
