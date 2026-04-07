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
      className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 ${
        isDragging
          ? 'border-[var(--accent)] bg-[var(--accent-dim)]'
          : selectedFile
          ? 'border-[var(--success)]/40 bg-[var(--success-dim)]'
          : 'border-[var(--border)] hover:border-[var(--accent)]/40 hover:bg-[var(--bg-elevated)]'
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
          <FileText size={28} className="text-[var(--success)]" />
          <p className="text-sm text-[var(--text-primary)] font-medium">
            {selectedFile.name}
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            {(selectedFile.size / 1024).toFixed(1)} KB
          </p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[var(--accent-dim)] flex items-center justify-center">
            <Upload size={22} className="text-[var(--accent)]" />
          </div>
          <div>
            <p className="text-sm text-[var(--text-secondary)]">
              Arraste um arquivo .docx ou clique para selecionar
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
