
import React from 'react';
import { 
  Image, Video, Music, FileText, Package, Archive, Folder,
  Smartphone, HardDrive, LayoutGrid, Clock, Star, ShieldCheck
} from 'lucide-react';
import { FileItem, AppItem, FileType } from './types';

export const CATEGORIES = [
  { id: 'images', name: 'Images', icon: <Image className="text-blue-500" />, type: 'image' as FileType, color: 'bg-blue-50' },
  { id: 'videos', name: 'Videos', icon: <Video className="text-purple-500" />, type: 'video' as FileType, color: 'bg-purple-50' },
  { id: 'music', name: 'Music', icon: <Music className="text-pink-500" />, type: 'audio' as FileType, color: 'bg-pink-50' },
  { id: 'docs', name: 'Documents', icon: <FileText className="text-emerald-500" />, type: 'document' as FileType, color: 'bg-emerald-50' },
  { id: 'apks', name: 'APKs', icon: <Package className="text-orange-500" />, type: 'apk' as FileType, color: 'bg-orange-50' },
  { id: 'archives', name: 'Archives', icon: <Archive className="text-amber-500" />, type: 'zip' as FileType, color: 'bg-amber-50' },
];

export const MOCK_FILES: FileItem[] = [
  { id: '1', name: 'Camera', type: 'folder', size: 0, updatedAt: '2023-10-25', parentId: null, isFavorite: false, isVault: false },
  { id: '2', name: 'Downloads', type: 'folder', size: 0, updatedAt: '2023-10-24', parentId: null, isFavorite: true, isVault: false },
  { id: '3', name: 'WhatsApp', type: 'folder', size: 0, updatedAt: '2023-10-20', parentId: null, isFavorite: false, isVault: false },
  { id: '4', name: 'vacation_photo.jpg', type: 'image', size: 2400000, updatedAt: '2023-10-25', parentId: '1', isFavorite: true, isVault: false, thumbnail: 'https://picsum.photos/200/200?random=1' },
  { id: '5', name: 'party_video.mp4', type: 'video', size: 45000000, updatedAt: '2023-10-24', parentId: '1', isFavorite: false, isVault: false, thumbnail: 'https://picsum.photos/200/200?random=2' },
  { id: '6', name: 'resume_v2.pdf', type: 'document', size: 450000, updatedAt: '2023-10-23', parentId: '2', isFavorite: false, isVault: false },
  { id: '7', name: 'whatsapp_installer.apk', type: 'apk', size: 35000000, updatedAt: '2023-10-20', parentId: '2', isFavorite: false, isVault: false },
  { id: '8', name: 'backup_2023.zip', type: 'zip', size: 120000000, updatedAt: '2023-09-15', parentId: null, isFavorite: false, isVault: false },
];

export const MOCK_APPS: AppItem[] = [
  { id: 'a1', name: 'WhatsApp', packageName: 'com.whatsapp', version: '2.23.1', size: 45000000, icon: 'https://picsum.photos/50/50?random=10', isSystem: false, installDate: '2023-05-10' },
  { id: 'a2', name: 'Instagram', packageName: 'com.instagram.android', version: '300.0.1', size: 85000000, icon: 'https://picsum.photos/50/50?random=11', isSystem: false, installDate: '2023-06-12' },
  { id: 'a3', name: 'Settings', packageName: 'com.android.settings', version: '13.0', size: 12000000, icon: 'https://picsum.photos/50/50?random=12', isSystem: true, installDate: '2022-01-01' },
  { id: 'a4', name: 'Spotify', packageName: 'com.spotify.music', version: '8.8.1', size: 65000000, icon: 'https://picsum.photos/50/50?random=13', isSystem: false, installDate: '2023-07-20' },
];
