
import React, { useState, useEffect, useMemo } from 'react';
// Fix: Added Folder to the lucide-react imports to resolve the "Cannot find name 'Folder'" error.
import { 
  Search, Menu, Plus, ArrowLeft, MoreVertical, 
  Grid, List, SlidersHorizontal, Trash2, Copy, 
  Share2, Info, User, Settings, ShieldCheck, 
  ChevronRight, Lock, Eye, EyeOff, Folder
} from 'lucide-react';
import BottomNav from './components/BottomNav';
import StorageWidget from './components/StorageWidget';
import CategoryGrid from './components/CategoryGrid';
import FileList from './components/FileList';
import { AppTab, ViewMode, FileItem, AppItem } from './types';
import { MOCK_FILES, MOCK_APPS } from './constants';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { formatSize, formatDate } from './utils/formatters';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.LIST);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentFolder, setCurrentFolder] = useState<string | null>(null);
  const [isVaultLocked, setIsVaultLocked] = useState(true);
  const [vaultPassword, setVaultPassword] = useState('');

  // Storage Stats Data
  const storageData = [
    { name: 'Images', value: 12.5, color: '#3B82F6' },
    { name: 'Videos', value: 25.8, color: '#A855F7' },
    { name: 'Apps', value: 18.2, color: '#EF4444' },
    { name: 'Docs', value: 4.5, color: '#10B981' },
    { name: 'Others', value: 39, color: '#94A3B8' },
  ];

  const filteredFiles = useMemo(() => {
    return MOCK_FILES.filter(f => {
      const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFolder = f.parentId === currentFolder;
      return matchesSearch && matchesFolder && !f.isVault;
    });
  }, [searchQuery, currentFolder]);

  const recentFiles = useMemo(() => MOCK_FILES.slice(0, 5), []);

  const handleFileClick = (file: FileItem) => {
    if (file.type === 'folder') {
      setCurrentFolder(file.id);
      setActiveTab(AppTab.FILES);
    } else {
      alert(`Opening ${file.name}...`);
    }
  };

  const renderHeader = () => {
    switch (activeTab) {
      case AppTab.HOME:
        return (
          <header className="px-5 py-4 flex justify-between items-center sticky top-0 bg-white/80 backdrop-blur-md z-40">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Menu size={18} className="text-white" />
              </div>
              <h1 className="text-lg font-bold text-gray-800 tracking-tight">File Manager Pro</h1>
            </div>
            <div className="flex gap-4 text-gray-500">
              <Search size={20} />
              <User size={20} />
            </div>
          </header>
        );
      case AppTab.FILES:
        return (
          <header className="px-5 py-4 flex flex-col sticky top-0 bg-white z-40 border-b border-gray-100">
             <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <button onClick={() => setCurrentFolder(null)}>
                  <ArrowLeft size={20} />
                </button>
                <h1 className="text-lg font-bold text-gray-800">
                  {currentFolder ? MOCK_FILES.find(f => f.id === currentFolder)?.name : 'Internal Storage'}
                </h1>
              </div>
              <div className="flex gap-4 text-gray-500">
                <Search size={20} />
                <button onClick={() => setViewMode(viewMode === ViewMode.LIST ? ViewMode.GRID : ViewMode.LIST)}>
                  {viewMode === ViewMode.LIST ? <Grid size={20} /> : <List size={20} />}
                </button>
                <MoreVertical size={20} />
              </div>
            </div>
            <div className="flex gap-2 text-xs text-gray-400 overflow-x-auto no-scrollbar pb-1">
              <span className="flex-shrink-0">Storage</span>
              <ChevronRight size={14} />
              <span className="flex-shrink-0 text-blue-600 font-semibold">{currentFolder ? MOCK_FILES.find(f => f.id === currentFolder)?.name : 'Root'}</span>
            </div>
          </header>
        );
      case AppTab.ANALYSIS:
        return (
          <header className="px-5 py-4 flex justify-between items-center sticky top-0 bg-white z-40">
            <h1 className="text-xl font-bold">Storage Analyzer</h1>
            <SlidersHorizontal size={20} className="text-gray-500" />
          </header>
        );
      case AppTab.APPS:
        return (
           <header className="px-5 py-4 flex justify-between items-center sticky top-0 bg-white z-40 border-b border-gray-100">
            <h1 className="text-xl font-bold">App Manager</h1>
            <div className="flex gap-4">
              <Search size={20} className="text-gray-500" />
              <MoreVertical size={20} className="text-gray-500" />
            </div>
          </header>
        );
      case AppTab.VAULT:
        return (
          <header className="px-5 py-4 flex items-center gap-4 sticky top-0 bg-white z-40">
            <ShieldCheck size={24} className="text-blue-600" />
            <h1 className="text-xl font-bold">Secure Vault</h1>
          </header>
        );
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME:
        return (
          <div className="p-5 pb-24 space-y-6">
            <StorageWidget />
            
            <section>
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Categories</h2>
              <CategoryGrid />
            </section>

            <section>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Recent Files</h2>
                <button className="text-xs text-blue-600 font-medium">View All</button>
              </div>
              <FileList files={recentFiles} viewMode={ViewMode.LIST} onFileClick={handleFileClick} />
            </section>

            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white relative overflow-hidden">
               <div className="relative z-10">
                 <h3 className="text-lg font-bold mb-1">Upgrade to PRO</h3>
                 <p className="text-xs text-blue-100 mb-4">Cloud backup, Ad-free, Unlimited Vault</p>
                 <button className="bg-white text-blue-700 px-6 py-2 rounded-full text-xs font-bold active:scale-95 transition-transform">
                   Start Trial
                 </button>
               </div>
               <ShieldCheck className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10" />
            </div>
          </div>
        );
      
      case AppTab.FILES:
        return (
          <div className="pb-24">
            {filteredFiles.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                <Folder size={64} className="mb-4 opacity-20" />
                <p>No files found</p>
              </div>
            ) : (
              <FileList files={filteredFiles} viewMode={viewMode} onFileClick={handleFileClick} />
            )}
            <button className="fixed bottom-24 right-6 w-14 h-14 bg-blue-600 text-white rounded-2xl shadow-lg flex items-center justify-center active:scale-90 transition-transform">
              <Plus size={28} />
            </button>
          </div>
        );

      case AppTab.ANALYSIS:
        return (
          <div className="p-5 pb-24 space-y-6">
            <div className="bg-white rounded-3xl p-6 material-shadow text-center">
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={storageData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {storageData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4">
                <p className="text-3xl font-bold">48.5 GB</p>
                <p className="text-sm text-gray-400">of 128 GB Used</p>
              </div>
            </div>

            <div className="space-y-3">
              {storageData.map((item) => (
                <div key={item.name} className="flex items-center justify-between p-4 bg-white rounded-2xl material-shadow">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <div>
                      <h4 className="text-sm font-semibold">{item.name}</h4>
                      <p className="text-[10px] text-gray-400">1.2k items</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-gray-700">{item.value}%</span>
                </div>
              ))}
            </div>

            <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-500 rounded-xl text-white">
                  <Trash2 size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-red-800">Clear Cache</h4>
                  <p className="text-xs text-red-600">8.2 GB can be cleaned</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-red-400" />
            </div>
          </div>
        );

      case AppTab.APPS:
        return (
          <div className="pb-24">
            <div className="flex gap-4 p-4 border-b border-gray-100 bg-white">
              <button className="px-4 py-1.5 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">Installed</button>
              <button className="px-4 py-1.5 bg-gray-100 text-gray-500 text-xs font-medium rounded-full">System</button>
              <button className="px-4 py-1.5 bg-gray-100 text-gray-500 text-xs font-medium rounded-full">Large</button>
            </div>
            <div className="bg-white overflow-hidden">
              {MOCK_APPS.map((app, idx) => (
                <div key={app.id} className={`flex items-center px-5 py-4 hover:bg-gray-50 ${idx !== MOCK_APPS.length - 1 ? 'border-b border-gray-50' : ''}`}>
                   <img src={app.icon} alt={app.name} className="w-12 h-12 rounded-xl mr-4" />
                   <div className="flex-1 min-w-0">
                     <h4 className="text-sm font-bold text-gray-800">{app.name}</h4>
                     <p className="text-[10px] text-gray-400">{app.packageName} • v{app.version}</p>
                     <p className="text-[10px] text-blue-600 font-semibold mt-1">{formatSize(app.size)}</p>
                   </div>
                   <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-xs font-bold active:bg-gray-200">
                     Options
                   </button>
                </div>
              ))}
            </div>
          </div>
        );

      case AppTab.VAULT:
        return (
          <div className="p-5 flex flex-col items-center justify-center min-h-[70vh]">
            {isVaultLocked ? (
              <div className="w-full max-w-sm text-center">
                <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                   <Lock size={48} />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Vault Locked</h2>
                <p className="text-sm text-gray-400 mb-8">Enter your security PIN to access hidden files and encrypted photos.</p>
                
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
                    <button 
                      key={num} 
                      onClick={() => setVaultPassword(p => (p.length < 4 ? p + num : p))}
                      className="w-full aspect-square bg-gray-100 rounded-2xl flex items-center justify-center text-xl font-bold text-gray-700 active:bg-blue-600 active:text-white transition-colors"
                    >
                      {num}
                    </button>
                  ))}
                  <button 
                    onClick={() => setVaultPassword('')}
                    className="w-full aspect-square bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-sm font-bold active:bg-red-600 active:text-white"
                  >
                    Clear
                  </button>
                </div>

                <div className="flex justify-center gap-4 mb-10">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className={`w-4 h-4 rounded-full border-2 border-blue-200 ${vaultPassword.length > i ? 'bg-blue-600 border-blue-600' : 'bg-transparent'}`} />
                  ))}
                </div>

                <button 
                  disabled={vaultPassword.length < 4}
                  onClick={() => setIsVaultLocked(false)}
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg disabled:opacity-50 active:scale-95 transition-all"
                >
                  Unlock Vault
                </button>
              </div>
            ) : (
              <div className="w-full pb-24">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-gray-800">Your Secure Files</h3>
                  <button onClick={() => setIsVaultLocked(true)} className="p-2 bg-gray-100 rounded-lg text-gray-600">
                    <Lock size={18} />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="aspect-square bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-gray-400 hover:border-blue-300 hover:text-blue-500 cursor-pointer">
                    <Plus size={24} />
                    <span className="text-[10px] mt-1 font-semibold">Add Files</span>
                  </div>
                </div>
                <div className="mt-10 p-6 bg-amber-50 rounded-3xl border border-amber-100 text-amber-800">
                   <div className="flex gap-3 items-start">
                     <Info className="flex-shrink-0 mt-1" size={18} />
                     <div>
                       <h4 className="text-sm font-bold">Privacy Notice</h4>
                       <p className="text-[11px] leading-relaxed mt-1 opacity-80">Files in vault are encrypted with AES-256. If you forget your PIN, files cannot be recovered without a recovery key.</p>
                     </div>
                   </div>
                </div>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-xl relative overflow-x-hidden">
      {renderHeader()}
      
      <main className="min-h-[calc(100vh-140px)]">
        {renderContent()}
      </main>

      <BottomNav 
        activeTab={activeTab} 
        onTabChange={(tab) => {
          setActiveTab(tab);
          // Optional: handle state resets
          if (tab !== AppTab.VAULT) setVaultPassword('');
        }} 
      />

      {/* Simplified Mobile-style Search Bar (for demo) */}
      {searchQuery && (
        <div className="fixed top-0 left-0 w-full h-16 bg-white z-50 flex items-center px-4 gap-4 animate-in slide-in-from-top">
          <ArrowLeft size={24} onClick={() => setSearchQuery('')} />
          <input 
            autoFocus
            className="flex-1 outline-none text-lg"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      )}
    </div>
  );
};

export default App;
