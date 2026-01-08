
export type FileType = 'image' | 'video' | 'audio' | 'document' | 'apk' | 'zip' | 'folder';

export interface FileItem {
  id: string;
  name: string;
  type: FileType;
  size: number;
  updatedAt: string;
  parentId: string | null;
  isFavorite: boolean;
  isVault: boolean;
  thumbnail?: string;
}

export interface AppItem {
  id: string;
  name: string;
  packageName: string;
  version: string;
  size: number;
  icon: string;
  isSystem: boolean;
  installDate: string;
}

export interface StorageStats {
  total: number;
  used: number;
  categories: {
    name: string;
    value: number;
    color: string;
  }[];
}

export enum ViewMode {
  LIST = 'list',
  GRID = 'grid'
}

export enum AppTab {
  HOME = 'home',
  FILES = 'files',
  ANALYSIS = 'analysis',
  APPS = 'apps',
  VAULT = 'vault'
}
