import { useCallback, useRef, useState } from 'react';
import { Upload, FileText } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  accept?: string;
  selectedFile?: File | null;
}

export function FileUpload({
  onFileSelect,
  accept = '.docx',
  selectedFile = null,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file && file.name.endsWith('.docx')) {
        onFileSelect(file);
      }
    },
    [onFileSelect]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        onFileSelect(file);
      }
    },
    [onFileSelect]
  );

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
        isDragging
          ? 'border-[#7C5CFC] bg-[#7C5CFC]/10'
          : selectedFile
          ? 'border-emerald-500/50 bg-emerald-500/5'
          : 'border-[#2A2D4A] hover:border-[#7C5CFC]/50 hover:bg-[#1C1F3A]'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
      {selectedFile ? (
        <div className="flex flex-col items-center gap-2">
          <FileText size={32} className="text-emerald-400" />
          <p className="text-sm text-[#E8E8F0] font-medium">
            {selectedFile.name}
          </p>
          <p className="text-xs text-[#8B8DA3]">
            {(selectedFile.size / 1024).toFixed(1)} KB
          </p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2">
          <Upload size={32} className="text-[#8B8DA3]" />
          <p className="text-sm text-[#8B8DA3]">
            Arraste um arquivo .docx ou clique para selecionar
          </p>
        </div>
      )}
    </div>
  );
}
