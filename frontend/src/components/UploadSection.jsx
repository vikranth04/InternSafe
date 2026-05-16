import { useState, useRef } from 'react';
import { UploadCloud, File, X, Loader2, ArrowRight, Sparkles } from 'lucide-react';

export default function UploadSection({ onSubmit, isLoading }) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile) => {
    // Only accept PDF, DOCX, TXT
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (validTypes.includes(selectedFile.type) || selectedFile.name.match(/\.(pdf|docx|txt)$/i)) {
      setFile(selectedFile);
    } else {
      alert("Please upload a PDF, DOCX, or TXT file.");
    }
  };

  const handleSubmit = () => {
    if (file && !isLoading) {
      onSubmit({ type: 'file', content: file });
    }
  };

  return (
    <div className="w-full animate-[fade-in_0.3s_ease-out]">
      {!file ? (
        <div 
          className={`relative w-full h-56 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-6 transition-all duration-300 ${
            dragActive 
              ? 'border-indigo-500 bg-indigo-500/10' 
              : 'border-white/[0.1] bg-[#0a0a0b] hover:border-indigo-500/50 hover:bg-white/[0.02]'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={inputRef}
            type="file"
            className="hidden"
            accept=".pdf,.docx,.txt"
            onChange={handleChange}
          />
          
          <div className="w-16 h-16 rounded-full bg-white/[0.03] flex items-center justify-center mb-4 shadow-inner">
            <UploadCloud className={`w-8 h-8 ${dragActive ? 'text-indigo-400' : 'text-gray-400'}`} />
          </div>
          
          <h3 className="text-lg font-medium text-white mb-2">
            Drag & drop your document here
          </h3>
          <p className="text-sm text-gray-500 mb-6 text-center max-w-sm">
            We securely analyze PDFs, Word Documents, and Text files to find hidden red flags.
          </p>
          
          <button 
            onClick={() => inputRef.current?.click()}
            className="px-6 py-2 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.05] text-white text-sm font-medium rounded-lg transition-colors"
          >
            Browse Files
          </button>
        </div>
      ) : (
        <div className="w-full h-56 rounded-2xl border border-white/[0.05] bg-[#0a0a0b] p-6 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                <File className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h4 className="text-base font-medium text-white truncate max-w-[200px] md:max-w-xs">{file.name}</h4>
                <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
            
            {!isLoading && (
              <button 
                onClick={() => setFile(null)}
                className="p-2 text-gray-500 hover:text-white hover:bg-white/[0.1] rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          
          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="relative px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 overflow-hidden group"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Scanning Document...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-indigo-200" />
                  <span>Analyze Document</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
