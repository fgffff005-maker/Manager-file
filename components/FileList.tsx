
import React from 'react';
import { MoreVertical, Folder, File, Heart } from 'lucide-react';
import { FileItem, ViewMode } from '../types';
import { formatSize, formatDate } from '../utils/formatters';

interface FileListProps {
  files: FileItem[];
  viewMode: ViewMode;
  onFileClick: (file: FileItem) => void;
}

const FileList: React.FC<FileListProps> = ({ files, viewMode, onFileClick }) => {
  if (viewMode === ViewMode.GRID) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4 p-4">
        {files.map((file) => (
          <div 
            key={file.id} 
            onClick={() => onFileClick(file)}
            className="flex flex-col items-center bg-white p-3 rounded-2xl material-shadow hover:bg-gray-50 transition-colors"
          >
            <div className="w-16 h-16 mb-2 flex items-center justify-center bg-gray-50 rounded-xl relative overflow-hidden">
              {file.thumbnail ? (
                <img src={file.thumbnail} alt={file.name} className="w-full h-full object-cover" />
              ) : file.type === 'folder' ? (
                <Folder size={40} className="text-blue-500 fill-blue-50" />
              ) : (
                <File size={32} className="text-gray-400" />
              )}
              {file.isFavorite && (
                <Heart size={12} className="absolute top-1 right-1 text-red-500 fill-red-500" />
              )}
            </div>
            <span className="text-xs font-medium text-center truncate w-full px-1">{file.name}</span>
            <span className="text-[10px] text-gray-400">{file.type === 'folder' ? 'Folder' : formatSize(file.size)}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl overflow-hidden material-shadow">
      {files.map((file, idx) => (
        <div 
          key={file.id}
          onClick={() => onFileClick(file)}
          className={`flex items-center px-5 py-3 hover:bg-gray-50 cursor-pointer active:bg-gray-100 ${idx !== files.length - 1 ? 'border-b border-gray-50' : ''}`}
        >
          <div className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-xl mr-4 flex-shrink-0 relative overflow-hidden">
             {file.thumbnail ? (
                <img src={file.thumbnail} alt={file.name} className="w-full h-full object-cover" />
              ) : file.type === 'folder' ? (
                <Folder size={24} className="text-blue-400 fill-blue-50" />
              ) : (
                <File size={20} className="text-gray-400" />
              )}
              {file.isFavorite && (
                <Heart size={10} className="absolute top-0 right-0 text-red-500 fill-red-500" />
              )}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-gray-800 truncate">{file.name}</h4>
            <div className="flex items-center text-[10px] text-gray-400">
              <span>{formatDate(file.updatedAt)}</span>
              <span className="mx-2">•</span>
              <span>{file.type === 'folder' ? 'Items' : formatSize(file.size)}</span>
            </div>
          </div>
          <button className="p-2 text-gray-300 hover:text-gray-600">
            <MoreVertical size={18} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default FileList;
