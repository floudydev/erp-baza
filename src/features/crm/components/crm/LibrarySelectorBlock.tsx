import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { apiService, type LeadFile, type LibraryFolder, ProductType } from '../../services/api';
import { useToast } from '../common/Toast';
import { DeleteConfirmModal } from './modals/DeleteConfirmModal';
import { 
  FileText, 
  Image as ImageIcon, 
  File, 
  Music, 
  Video, 
  Archive, 
  FileSpreadsheet,
  Folder,
  FolderPlus,
  Download,
  Plus
} from 'lucide-react';

interface LibrarySelectorBlockProps {
  productType?: ProductType;
  onModalOpen?: () => void;
}

const LibrarySelectorBlock: React.FC<LibrarySelectorBlockProps> = ({ productType: initialProductType = ProductType.SALES, onModalOpen }) => {
  const { showToast, ToastContainer } = useToast();
  const [selectedProductType, setSelectedProductType] = useState<ProductType>(initialProductType);
  
  // Синхронизация с пропсом productType при его изменении
  useEffect(() => {
    setSelectedProductType(initialProductType);
  }, [initialProductType]);
  
  const getProductTypeLabel = (type: ProductType): string => {
    switch (type) {
      case ProductType.SALES: return 'Продажи';
      case ProductType.NETWORK: return 'Сеть';
      case ProductType.OWNER: return 'Собственник';
      case ProductType.AGENT: return 'Посредник';
      default: return 'Продажи';
    }
  };
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'common' | 'library'>('common');
  
  // Состояния для общей библиотеки (базовые файлы)
  const [baseFiles, setBaseFiles] = useState<Array<LeadFile & { _id?: string }>>([]);
  const [isLoadingBaseFiles, setIsLoadingBaseFiles] = useState(false);
  
  // Состояния для личной библиотеки (библиотека риелтора)
  const [libraryFiles, setLibraryFiles] = useState<Array<LeadFile & { _id?: string }>>([]);
  const [libraryFolders, setLibraryFolders] = useState<LibraryFolder[]>([]);
  const [isLoadingLibraryFiles, setIsLoadingLibraryFiles] = useState(false);
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [folderPath, setFolderPath] = useState<LibraryFolder[]>([]); // Для навигации
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploadingLibraryFiles, setIsUploadingLibraryFiles] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [newFolderName, setNewFolderName] = useState('');
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [showCreateFolderInput, setShowCreateFolderInput] = useState(false);
  const [deletingFileId, setDeletingFileId] = useState<string | null>(null);
  const [deletingFolderId, setDeletingFolderId] = useState<string | null>(null);
  const [deleteFileConfirm, setDeleteFileConfirm] = useState<{ isOpen: boolean; file: LeadFile & { _id?: string } | null }>({ isOpen: false, file: null });
  const [deleteFolderConfirm, setDeleteFolderConfirm] = useState<{ isOpen: boolean; folder: LibraryFolder | null }>({ isOpen: false, folder: null });

  // Загрузка базовых файлов
  const loadBaseFiles = useCallback(async () => {
    setIsLoadingBaseFiles(true);
    try {
      const response = await apiService.getBaseFiles(selectedProductType);
      if (response.success && response.data) {
        setBaseFiles(response.data.files);
      } else {
        console.error('Failed to load base files:', response.message);
        setBaseFiles([]);
      }
    } catch (error) {
      console.error('Failed to load base files:', error);
      setBaseFiles([]);
    } finally {
      setIsLoadingBaseFiles(false);
    }
  }, [selectedProductType]);

  // Загрузка файлов библиотеки риелтора
  const loadLibraryFiles = useCallback(async (folderId?: string | null) => {
    setIsLoadingLibraryFiles(true);
    try {
      const response = await apiService.getRealtorLibraryFiles(folderId || null, true, selectedProductType);
      if (response.success && response.data) {
        const files = response.data.files || [];
        const folders = response.data.folders || [];
        console.log('Loaded library files:', { filesCount: files.length, foldersCount: folders.length, folders });
        setLibraryFiles(files);
        setLibraryFolders(folders);
      } else {
        console.error('Failed to load library files:', response.message);
        setLibraryFiles([]);
        setLibraryFolders([]);
      }
    } catch (error) {
      console.error('Failed to load library files:', error);
      setLibraryFiles([]);
      setLibraryFolders([]);
    } finally {
      setIsLoadingLibraryFiles(false);
    }
  }, [selectedProductType]);

  // Загрузка файлов в библиотеку
  const handleUploadLibraryFiles = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    setIsUploadingLibraryFiles(true);
    setUploadError(null);

    try {
      const filesArray = Array.from(selectedFiles);
      
      // Константы валидации
      const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB
      const MAX_FILES_PER_UPLOAD = 10;
      
      // Проверка количества файлов
      if (filesArray.length > MAX_FILES_PER_UPLOAD) {
        setUploadError(`Можно загрузить максимум ${MAX_FILES_PER_UPLOAD} файлов за раз`);
        setIsUploadingLibraryFiles(false);
        return;
      }


      const response = await apiService.uploadLibraryFiles(filesArray, currentFolderId);
      
      if (response.success) {
        await loadLibraryFiles(currentFolderId);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      } else {
        setUploadError(response.message || 'Ошибка при загрузке файлов в библиотеку');
      }
    } catch (error: any) {
      console.error('Failed to upload library files:', error);
      setUploadError(error.response?.data?.message || 'Ошибка при загрузке файлов в библиотеку');
    } finally {
      setIsUploadingLibraryFiles(false);
    }
  };

  // Загрузка файлов при открытии модалки или изменении selectedProductType или папки
  useEffect(() => {
    if (isModalOpen) {
      loadBaseFiles();
      loadLibraryFiles(currentFolderId);
    } else {
      setBaseFiles([]);
      setLibraryFiles([]);
      setLibraryFolders([]);
      setUploadError(null);
      setSelectedCategory('common');
      setCurrentFolderId(null);
      setFolderPath([]);
    }
  }, [isModalOpen, selectedProductType, currentFolderId, loadBaseFiles, loadLibraryFiles]);

  const decodeFilename = (name?: string): string => {
    if (!name) return 'Без названия';
    try {
      return decodeURIComponent(escape(name)) || name;
    } catch {
      return name;
    }
  };

  const handleDownloadFile = useCallback((file: LeadFile) => {
    if (file.url) {
      window.open(file.url, '_blank');
    }
  }, []);

  const handleDeleteFileClick = useCallback((file: LeadFile & { _id?: string }) => {
    if (!file._id && !file.filename) return;
    setDeleteFileConfirm({ isOpen: true, file });
  }, []);

  const handleDeleteFileConfirm = useCallback(async () => {
    if (!deleteFileConfirm.file) return;
    
    const file = deleteFileConfirm.file;
    const fileId = file._id || file.filename;
    if (!fileId) return;

    setDeleteFileConfirm({ isOpen: false, file: null });
    setDeletingFileId(fileId);
    
    try {
      const response = await apiService.deleteLibraryFile(fileId);
      if (response.success) {
        await loadLibraryFiles(currentFolderId);
        showToast('Файл успешно удален', 'success');
      } else {
        showToast(response.message || 'Ошибка при удалении файла', 'error');
      }
    } catch (error: any) {
      console.error('Failed to delete file:', error);
      showToast(error.response?.data?.message || 'Ошибка при удалении файла', 'error');
    } finally {
      setDeletingFileId(null);
    }
  }, [deleteFileConfirm.file, loadLibraryFiles, currentFolderId, showToast]);

  const handleCreateFolder = useCallback(async () => {
    if (!newFolderName.trim()) {
      setShowCreateFolderInput(false);
      return;
    }

    setIsCreatingFolder(true);
    try {
      const response = await apiService.createLibraryFolder(newFolderName.trim(), currentFolderId);
      if (response.success) {
        setNewFolderName('');
        setShowCreateFolderInput(false);
        await loadLibraryFiles(currentFolderId);
        showToast('Папка успешно создана', 'success');
      } else {
        showToast(response.message || 'Ошибка при создании папки', 'error');
      }
    } catch (error: any) {
      console.error('Failed to create folder:', error);
      showToast(error.response?.data?.message || 'Ошибка при создании папки', 'error');
    } finally {
      setIsCreatingFolder(false);
    }
  }, [newFolderName, currentFolderId, loadLibraryFiles, showToast]);

  const handleDeleteFolderClick = useCallback(async (folder: LibraryFolder) => {
    // Проверяем, есть ли в папке файлы или подпапки
    try {
      const checkResponse = await apiService.getRealtorLibraryFiles(folder._id, true, selectedProductType);
      if (checkResponse.success && checkResponse.data) {
        const filesCount = checkResponse.data.files?.length || 0;
        const foldersCount = checkResponse.data.folders?.length || 0;
        
        if (filesCount > 0 || foldersCount > 0) {
          showToast(`Невозможно удалить папку "${folder.name}". В папке есть файлы (${filesCount}) или подпапки (${foldersCount}). Сначала удалите все содержимое папки.`, 'warning');
          return;
        }
      }
    } catch (error) {
      console.error('Failed to check folder contents:', error);
      // Если не удалось проверить, все равно показываем предупреждение
    }

    setDeleteFolderConfirm({ isOpen: true, folder });
  }, [selectedProductType, showToast]);

  const handleDeleteFolderConfirm = useCallback(async () => {
    if (!deleteFolderConfirm.folder) return;

    const folder = deleteFolderConfirm.folder;
    setDeleteFolderConfirm({ isOpen: false, folder: null });
    setDeletingFolderId(folder._id);
    
    try {
      const response = await apiService.deleteLibraryFolder(folder._id, false);
      if (response.success) {
        await loadLibraryFiles(currentFolderId);
        showToast('Папка успешно удалена', 'success');
      } else {
        showToast(response.message || 'Ошибка при удалении папки', 'error');
      }
    } catch (error: any) {
      console.error('Failed to delete folder:', error);
      showToast(error.response?.data?.message || 'Ошибка при удалении папки', 'error');
    } finally {
      setDeletingFolderId(null);
    }
  }, [deleteFolderConfirm.folder, loadLibraryFiles, currentFolderId, showToast]);

  const handleNavigateToFolder = useCallback((folder: LibraryFolder) => {
    // Если мы находимся в папке, добавляем её в путь перед переходом в подпапку
    const newPath = [...folderPath];
    if (currentFolderId) {
      const currentFolder = libraryFolders.find(f => f._id === currentFolderId);
      if (currentFolder && !newPath.find(f => f._id === currentFolder._id)) {
        newPath.push(currentFolder);
      }
    }
    // Добавляем новую папку в путь
    newPath.push(folder);
    setFolderPath(newPath);
    setCurrentFolderId(folder._id);
    // Загружаем файлы и папки из выбранной папки
    loadLibraryFiles(folder._id);
  }, [folderPath, currentFolderId, libraryFolders, loadLibraryFiles]);

  const getFileIcon = (mimeType: string, size: number = 20) => {
    const iconProps = { size, className: 'flex-shrink-0' };
    
    if (mimeType.includes('pdf')) {
      return <FileText {...iconProps} className="text-red-600" />;
    } else if (mimeType.includes('excel') || mimeType.includes('spreadsheet') || mimeType.includes('xls') || mimeType.includes('xlsx')) {
      return <FileSpreadsheet {...iconProps} className="text-green-600" />;
    } else if (mimeType.includes('word') || mimeType.includes('document') || mimeType.includes('doc') || mimeType.includes('docx')) {
      return <FileText {...iconProps} className="text-blue-600" />;
    } else if (mimeType.includes('image')) {
      return <ImageIcon {...iconProps} className="text-yellow-500" />;
    } else if (mimeType.includes('audio') || mimeType.includes('mp3') || mimeType.includes('wav') || mimeType.includes('ogg')) {
      return <Music {...iconProps} className="text-purple-600" />;
    } else if (mimeType.includes('video') || mimeType.includes('mp4') || mimeType.includes('avi') || mimeType.includes('mov')) {
      return <Video {...iconProps} className="text-pink-600" />;
    } else if (mimeType.includes('zip') || mimeType.includes('rar') || mimeType.includes('archive') || mimeType.includes('7z')) {
      return <Archive {...iconProps} className="text-orange-600" />;
    }
    return <File {...iconProps} className="text-gray-600" />;
  };

  const formatFileSize = (size: number): string => {
    if (size === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(size) / Math.log(k));
    return Math.round(size / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const currentFiles = selectedCategory === 'common' ? baseFiles : libraryFiles;
  const isLoading = selectedCategory === 'common' ? isLoadingBaseFiles : isLoadingLibraryFiles;

  return (
    <>
      <div 
        className="border md:border-dream-secondary border-gray-200 rounded-[25px] bg-blue-50 p-4 cursor-pointer hover:bg-blue-100 transition-colors"
        onClick={() => {
          setIsModalOpen(true);
          onModalOpen?.();
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 3H14C12.6744 3.00156 11.4035 3.52885 10.4662 4.46619C9.52885 5.40353 9.00156 6.6744 9 8V28C9 28.2652 9.10536 28.5196 9.29289 28.7071C9.48043 28.8946 9.73478 29 10 29C10.2652 29 10.5196 28.8946 10.7071 28.7071C10.8946 28.5196 11 28.2652 11 28V8C11.0009 7.20462 11.3172 6.44206 11.8796 5.87964C12.4421 5.31722 13.2046 5.00087 14 5H18C18.7954 5.00087 19.5579 5.31722 20.1204 5.87964C20.6828 6.44206 20.9991 7.20462 21 8V24C21 24.7956 20.6839 25.5587 20.1213 26.1213C19.5587 26.6839 18.7956 27 18 27C17.2044 27 16.4413 26.6839 15.8787 26.1213C15.3161 25.5587 15 24.7956 15 24V11C15 10.7348 15.1054 10.4804 15.2929 10.2929C15.4804 10.1054 15.7348 10 16 10C16.2652 10 16.5196 10.1054 16.7071 10.2929C16.8946 10.4804 17 10.7348 17 11V23C17 23.2652 17.1054 23.5196 17.2929 23.7071C17.4804 23.8946 17.7348 24 18 24C18.2652 24 18.5196 23.8946 18.7071 23.7071C18.8946 23.5196 19 23.2652 19 23V11C19 10.2044 18.6839 9.44129 18.1213 8.87868C17.5587 8.31607 16.7956 8 16 8C15.2044 8 14.4413 8.31607 13.8787 8.87868C13.3161 9.44129 13 10.2044 13 11V24C13 25.3261 13.5268 26.5979 14.4645 27.5355C15.4021 28.4732 16.6739 29 18 29C19.3261 29 20.5979 28.4732 21.5355 27.5355C22.4732 26.5979 23 25.3261 23 24V8C22.9984 6.6744 22.4712 5.40353 21.5338 4.46619C20.5965 3.52885 19.3256 3.00156 18 3Z" fill="#555454"/>
            </svg>
            <div className="flex flex-col">
              <span 
                className="text-gray-800"
                style={{
                  fontFamily: 'Comfortaa, sans-serif',
                  fontWeight: 700,
                  fontStyle: 'normal',
                  fontSize: '18px',
                  lineHeight: '100%',
                  letterSpacing: '0px',
                  leadingTrim: 'none'
                } as React.CSSProperties & { leadingTrim?: string }}
              >
                Библиотека
              </span>
              <span className="text-xs text-gray-500">{getProductTypeLabel(selectedProductType)}</span>
            </div>
          </div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Модалка библиотек */}
      {isModalOpen && createPortal(
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[70] p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="bg-white rounded-[25px] shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex flex-col">
                <h2 className="text-xl font-bold text-gray-800">Библиотека</h2>
                <div className="flex items-center gap-4 mt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="library-product"
                      value="SALES"
                      checked={selectedProductType === ProductType.SALES}
                      onChange={(e) => setSelectedProductType(ProductType.SALES)}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                      selectedProductType === ProductType.SALES
                        ? 'border-dream-primary bg-white'
                        : 'border-gray-500'
                    }`}>
                      {selectedProductType === ProductType.SALES && (
                        <div className="w-2 h-2 rounded-full bg-dream-primary" />
                      )}
                    </div>
                    <span className={"text-sm " + (selectedProductType === ProductType.SALES ? 'text-dream-primary font-medium' : 'text-gray-500')}>
                      Продажи
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="library-product"
                      value="NETWORK"
                      checked={selectedProductType === ProductType.NETWORK}
                      onChange={(e) => setSelectedProductType(ProductType.NETWORK)}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                      selectedProductType === ProductType.NETWORK
                        ? 'border-dream-primary bg-white'
                        : 'border-gray-500'
                    }`}>
                      {selectedProductType === ProductType.NETWORK && (
                        <div className="w-2 h-2 rounded-full bg-dream-primary" />
                      )}
                    </div>
                    <span className={"text-sm " + (selectedProductType === ProductType.NETWORK ? 'text-dream-primary font-medium' : 'text-gray-500')}>
                      Сеть
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="library-product"
                      value="OWNER"
                      checked={selectedProductType === ProductType.OWNER}
                      onChange={() => setSelectedProductType(ProductType.OWNER)}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                      selectedProductType === ProductType.OWNER
                        ? 'border-dream-primary bg-white'
                        : 'border-gray-500'
                    }`}>
                      {selectedProductType === ProductType.OWNER && (
                        <div className="w-2 h-2 rounded-full bg-dream-primary" />
                      )}
                    </div>
                    <span className={"text-sm " + (selectedProductType === ProductType.OWNER ? 'text-dream-primary font-medium' : 'text-gray-500')}>
                      Собственник
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="library-product"
                      value="AGENT"
                      checked={selectedProductType === ProductType.AGENT}
                      onChange={() => setSelectedProductType(ProductType.AGENT)}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                      selectedProductType === ProductType.AGENT
                        ? 'border-dream-primary bg-white'
                        : 'border-gray-500'
                    }`}>
                      {selectedProductType === ProductType.AGENT && (
                        <div className="w-2 h-2 rounded-full bg-dream-primary" />
                      )}
                    </div>
                    <span className={"text-sm " + (selectedProductType === ProductType.AGENT ? 'text-dream-primary font-medium' : 'text-gray-500')}>
                      Посредник
                    </span>
                  </label>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Закрыть"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

            {/* Табы для категорий */}
            <div className="flex border-b border-gray-200 px-6">
              <button
                onClick={() => setSelectedCategory('common')}
                className={`px-4 py-3 font-bold text-base transition-colors border-b-2 ${
                  selectedCategory === 'common'
                    ? 'border-dream-primary text-black'
                    : 'border-transparent text-black hover:text-gray-700'
                }`}
              >
                Общая библиотека
              </button>
              <button
                onClick={() => setSelectedCategory('library')}
                className={`px-4 py-3 font-bold text-base transition-colors border-b-2 ${
                  selectedCategory === 'library'
                    ? 'border-dream-primary text-black'
                    : 'border-transparent text-black hover:text-gray-700'
                }`}
              >
                Личная библиотека
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {uploadError && (
                <div className="w-full p-3 bg-red-100 text-red-600 rounded-lg text-sm mb-4">
                  {uploadError}
                </div>
              )}

              {/* Категория Общая библиотека - системные файлы */}
              {selectedCategory === 'common' && (
                <div className="w-full">
                  <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      Библиотека Baza.sale - "{getProductTypeLabel(selectedProductType)}". Файлы доступны только для просмотра и скачивания.
                    </p>
                  </div>
                  {isLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <svg className="animate-spin h-6 w-6 text-dream-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span className="ml-2 text-gray-600">Загрузка системных файлов...</span>
                    </div>
                  ) : currentFiles.length > 0 ? (
                    <div className="w-full flex flex-col gap-2">
                      {currentFiles.map((file, index) => {
                        const fileId = file._id || file.filename;
                        const isImage = file.mimeType?.includes('image');
                        return (
                          <div
                            key={fileId || index}
                            className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-gray-300 bg-gray-50"
                          >
                            <div className="flex items-center gap-2 flex-1 min-w-0">
                              {isImage && file.url ? (
                                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200">
                                  <img 
                                    src={file.url} 
                                    alt={decodeFilename(file.originalName)}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                      (e.target as HTMLImageElement).style.display = 'none';
                                    }}
                                  />
                                </div>
                              ) : (
                                getFileIcon(file.mimeType || '', 24)
                              )}
                              <div className="flex flex-col min-w-0 flex-1">
                                <span className="text-sm font-medium truncate">{decodeFilename(file.originalName)}</span>
                                <span className="text-xs text-gray-500">{formatFileSize(file.size)}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleDownloadFile(file)}
                                className="cursor-pointer p-2 hover:bg-gray-100 rounded transition-colors"
                                title="Скачать"
                              >
                                <Download size={18} className="text-dream-primary" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-gray-500 text-sm text-center py-8">Нет доступных системных файлов</div>
                  )}
                </div>
              )}

              {/* Категория Личная библиотека */}
              {selectedCategory === 'library' && (
                <div className="w-full">
                  {/* Навигация по папкам и список папок */}
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    {/* Хлебные крошки - путь папок */}
                    <div className="mb-3 flex items-center gap-2 flex-wrap">
                      <button
                        onClick={() => {
                          setCurrentFolderId(null);
                          setFolderPath([]);
                          loadLibraryFiles(null);
                        }}
                        className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                          !currentFolderId
                            ? 'bg-dream-primary text-white font-medium'
                            : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                        }`}
                      >
                        📁 Главная
                      </button>
                      {/* Отображаем путь из folderPath */}
                      {folderPath.map((folder, index) => (
                        <React.Fragment key={folder._id}>
                          <span className="text-gray-400">/</span>
                          <button
                            onClick={() => {
                              const newPath = folderPath.slice(0, index + 1);
                              setFolderPath(newPath);
                              setCurrentFolderId(folder._id);
                              loadLibraryFiles(folder._id);
                            }}
                            className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            {folder.name}
                          </button>
                        </React.Fragment>
                      ))}
                      {/* Отображаем текущую папку, если она есть и её нет в пути */}
                      {currentFolderId && !folderPath.find(f => f._id === currentFolderId) && (
                        <>
                          <span className="text-gray-400">/</span>
                          <span className="px-3 py-1.5 text-sm text-gray-800 font-medium">
                            {libraryFolders.find(f => f._id === currentFolderId)?.name || 'Текущая папка'}
                          </span>
                        </>
                      )}
                    </div>

                    {/* Список папок в текущей директории и кнопка создания */}
                    <div className="flex items-center gap-2 flex-wrap">
                      {libraryFolders.length > 0 && (
                        <>
                          <span className="text-xs text-gray-500 font-medium">Папки:</span>
                          {libraryFolders.map((folder) => (
                            <button
                              key={folder._id}
                              onClick={() => handleNavigateToFolder(folder)}
                              className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border border-yellow-300 bg-yellow-50 hover:bg-yellow-100 text-gray-700 transition-colors group"
                              title={`Открыть папку "${folder.name}"`}
                            >
                              <Folder size={16} className="text-yellow-600" />
                              <span>{folder.name}</span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteFolderClick(folder);
                                }}
                                disabled={deletingFolderId === folder._id}
                                className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                                title="Удалить папку"
                              >
                                {deletingFolderId === folder._id ? (
                                  <svg className="animate-spin h-3 w-3 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                  </svg>
                                ) : (
                                  <svg width="18" height="18" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M19.793 7.29102C19.5167 7.29102 19.2517 7.40076 19.0564 7.59611C18.861 7.79146 18.7513 8.05642 18.7513 8.33268V19.99C18.7214 20.5167 18.4846 21.0103 18.0924 21.3633C17.7003 21.7162 17.1845 21.8999 16.6576 21.8743H8.34505C7.81807 21.8999 7.30233 21.7162 6.91016 21.3633C6.518 21.0103 6.28118 20.5167 6.2513 19.99V8.33268C6.2513 8.05642 6.14156 7.79146 5.9462 7.59611C5.75085 7.40076 5.4859 7.29102 5.20964 7.29102C4.93337 7.29102 4.66842 7.40076 4.47307 7.59611C4.27772 7.79146 4.16797 8.05642 4.16797 8.33268V19.99C4.1977 21.0694 4.65399 22.093 5.43691 22.8367C6.21982 23.5804 7.26554 23.9834 8.34505 23.9577H16.6576C17.7371 23.9834 18.7828 23.5804 19.5657 22.8367C20.3486 22.093 20.8049 21.0694 20.8346 19.99V8.33268C20.8346 8.05642 20.7249 7.79146 20.5295 7.59611C20.3342 7.40076 20.0692 7.29102 19.793 7.29102Z" fill="#358CD2"/>
                                    <path d="M20.8333 4.16602H16.6667V2.08268C16.6667 1.80642 16.5569 1.54146 16.3616 1.34611C16.1662 1.15076 15.9013 1.04102 15.625 1.04102H9.375C9.09873 1.04102 8.83378 1.15076 8.63843 1.34611C8.44308 1.54146 8.33333 1.80642 8.33333 2.08268V4.16602H4.16667C3.8904 4.16602 3.62545 4.27576 3.4301 4.47111C3.23475 4.66646 3.125 4.93142 3.125 5.20768C3.125 5.48395 3.23475 5.7489 3.4301 5.94425C3.62545 6.1396 3.8904 6.24935 4.16667 6.24935H20.8333C21.1096 6.24935 21.3746 6.1396 21.5699 5.94425C21.7653 5.7489 21.875 5.48395 21.875 5.20768C21.875 4.93142 21.7653 4.66646 21.5699 4.47111C21.3746 4.27576 21.1096 4.16602 20.8333 4.16602ZM10.4167 4.16602V3.12435H14.5833V4.16602H10.4167Z" fill="#358CD2"/>
                                    <path d="M11.4583 17.7083V10.4167C11.4583 10.1404 11.3486 9.87545 11.1532 9.6801C10.9579 9.48475 10.6929 9.375 10.4167 9.375C10.1404 9.375 9.87545 9.48475 9.6801 9.6801C9.48475 9.87545 9.375 10.1404 9.375 10.4167V17.7083C9.375 17.9846 9.48475 18.2496 9.6801 18.4449C9.87545 18.6403 10.1404 18.75 10.4167 18.75C10.6929 18.75 10.9579 18.6403 11.1532 18.4449C11.3486 18.2496 11.4583 17.9846 11.4583 17.7083Z" fill="#358CD2"/>
                                    <path d="M15.6263 17.7083V10.4167C15.6263 10.1404 15.5166 9.87545 15.3212 9.6801C15.1259 9.48475 14.8609 9.375 14.5846 9.375C14.3084 9.375 14.0434 9.48475 13.8481 9.6801C13.6527 9.87545 13.543 10.1404 13.543 10.4167V17.7083C13.543 17.9846 13.6527 18.2496 13.8481 18.4449C14.0434 18.6403 14.3084 18.75 14.5846 18.75C14.8609 18.75 15.1259 18.6403 15.3212 18.4449C15.5166 18.2496 15.6263 17.9846 15.6263 17.7083Z" fill="#358CD2"/>
                                  </svg>
                                )}
                              </button>
                            </button>
                          ))}
                        </>
                      )}
                      
                      {/* Кнопка создания папки */}
                      {showCreateFolderInput ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={newFolderName}
                            onChange={(e) => setNewFolderName(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleCreateFolder();
                              } else if (e.key === 'Escape') {
                                setShowCreateFolderInput(false);
                                setNewFolderName('');
                              }
                            }}
                            placeholder="Название папки"
                            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-dream-primary"
                            autoFocus
                          />
                          <button
                            onClick={handleCreateFolder}
                            disabled={isCreatingFolder || !newFolderName.trim()}
                            className="px-3 py-1.5 text-sm bg-dream-primary text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                          >
                            {isCreatingFolder ? 'Создание...' : 'Создать'}
                          </button>
                          <button
                            onClick={() => {
                              setShowCreateFolderInput(false);
                              setNewFolderName('');
                            }}
                            className="px-3 py-1.5 text-sm bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                          >
                            Отмена
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setShowCreateFolderInput(true)}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border border-dashed border-gray-400 bg-white hover:bg-gray-50 text-gray-700 transition-colors"
                          title="Создать новую папку"
                        >
                          <FolderPlus size={16} className="text-gray-600" />
                          <span>Создать папку</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {isLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <svg className="animate-spin h-6 w-6 text-dream-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span className="ml-2 text-gray-600">Загрузка библиотеки...</span>
                    </div>
                  ) : (
                    <>
                      {/* Список файлов */}
                      {currentFiles.length > 0 && (
                        <div className="w-full mb-4">
                          <h3 className="text-sm font-semibold text-gray-700 mb-2">Файлы ({currentFiles.length})</h3>
                          <div className="w-full flex flex-col gap-2">
                            {currentFiles.map((file, index) => {
                              const fileId = file._id || file.filename;
                              const isImage = file.mimeType?.includes('image');
                              return (
                                <div
                                  key={fileId || index}
                                  className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-gray-300 bg-gray-50"
                                >
                                  <div className="flex items-center gap-2 flex-1 min-w-0">
                                    {isImage && file.url ? (
                                      <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200">
                                        <img 
                                          src={file.url} 
                                          alt={decodeFilename(file.originalName)}
                                          className="w-full h-full object-cover"
                                          onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = 'none';
                                          }}
                                        />
                                      </div>
                                    ) : (
                                      getFileIcon(file.mimeType || '', 24)
                                    )}
                                    <div className="flex flex-col min-w-0 flex-1">
                                      <span className="text-sm font-medium truncate">{decodeFilename(file.originalName)}</span>
                                      <span className="text-xs text-gray-500">{formatFileSize(file.size)}</span>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <button
                                      onClick={() => handleDownloadFile(file)}
                                      className="cursor-pointer p-2 hover:bg-gray-100 rounded transition-colors"
                                      title="Скачать"
                                    >
                                      <Download size={18} className="text-dream-primary" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteFileClick(file)}
                                      disabled={deletingFileId === fileId}
                                      className="cursor-pointer p-2 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
                                      title="Удалить"
                                    >
                                      {deletingFileId === fileId ? (
                                        <svg className="animate-spin h-4 w-4 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                      ) : (
                                        <svg width="18" height="18" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                          <path d="M19.793 7.29102C19.5167 7.29102 19.2517 7.40076 19.0564 7.59611C18.861 7.79146 18.7513 8.05642 18.7513 8.33268V19.99C18.7214 20.5167 18.4846 21.0103 18.0924 21.3633C17.7003 21.7162 17.1845 21.8999 16.6576 21.8743H8.34505C7.81807 21.8999 7.30233 21.7162 6.91016 21.3633C6.518 21.0103 6.28118 20.5167 6.2513 19.99V8.33268C6.2513 8.05642 6.14156 7.79146 5.9462 7.59611C5.75085 7.40076 5.4859 7.29102 5.20964 7.29102C4.93337 7.29102 4.66842 7.40076 4.47307 7.59611C4.27772 7.79146 4.16797 8.05642 4.16797 8.33268V19.99C4.1977 21.0694 4.65399 22.093 5.43691 22.8367C6.21982 23.5804 7.26554 23.9834 8.34505 23.9577H16.6576C17.7371 23.9834 18.7828 23.5804 19.5657 22.8367C20.3486 22.093 20.8049 21.0694 20.8346 19.99V8.33268C20.8346 8.05642 20.7249 7.79146 20.5295 7.59611C20.3342 7.40076 20.0692 7.29102 19.793 7.29102Z" fill="#358CD2"/>
                                          <path d="M20.8333 4.16602H16.6667V2.08268C16.6667 1.80642 16.5569 1.54146 16.3616 1.34611C16.1662 1.15076 15.9013 1.04102 15.625 1.04102H9.375C9.09873 1.04102 8.83378 1.15076 8.63843 1.34611C8.44308 1.54146 8.33333 1.80642 8.33333 2.08268V4.16602H4.16667C3.8904 4.16602 3.62545 4.27576 3.4301 4.47111C3.23475 4.66646 3.125 4.93142 3.125 5.20768C3.125 5.48395 3.23475 5.7489 3.4301 5.94425C3.62545 6.1396 3.8904 6.24935 4.16667 6.24935H20.8333C21.1096 6.24935 21.3746 6.1396 21.5699 5.94425C21.7653 5.7489 21.875 5.48395 21.875 5.20768C21.875 4.93142 21.7653 4.66646 21.5699 4.47111C21.3746 4.27576 21.1096 4.16602 20.8333 4.16602ZM10.4167 4.16602V3.12435H14.5833V4.16602H10.4167Z" fill="#358CD2"/>
                                          <path d="M11.4583 17.7083V10.4167C11.4583 10.1404 11.3486 9.87545 11.1532 9.6801C10.9579 9.48475 10.6929 9.375 10.4167 9.375C10.1404 9.375 9.87545 9.48475 9.6801 9.6801C9.48475 9.87545 9.375 10.1404 9.375 10.4167V17.7083C9.375 17.9846 9.48475 18.2496 9.6801 18.4449C9.87545 18.6403 10.1404 18.75 10.4167 18.75C10.6929 18.75 10.9579 18.6403 11.1532 18.4449C11.3486 18.2496 11.4583 17.9846 11.4583 17.7083Z" fill="#358CD2"/>
                                          <path d="M15.6263 17.7083V10.4167C15.6263 10.1404 15.5166 9.87545 15.3212 9.6801C15.1259 9.48475 14.8609 9.375 14.5846 9.375C14.3084 9.375 14.0434 9.48475 13.8481 9.6801C13.6527 9.87545 13.543 10.1404 13.543 10.4167V17.7083C13.543 17.9846 13.6527 18.2496 13.8481 18.4449C14.0434 18.6403 14.3084 18.75 14.5846 18.75C14.8609 18.75 15.1259 18.6403 15.3212 18.4449C15.5166 18.2496 15.6263 17.9846 15.6263 17.7083Z" fill="#358CD2"/>
                                        </svg>
                                      )}
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Сообщение, если нет ни папок, ни файлов */}
                      {libraryFolders.length === 0 && currentFiles.length === 0 && (
                        <div className="text-gray-500 text-sm text-center py-4 mb-4">Папка пуста</div>
                      )}
                    </>
                  )}
                  
                  {/* Кнопка загрузки файлов */}
                  <div className="flex flex-col gap-2 items-center">
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      onChange={handleUploadLibraryFiles}
                      className="hidden"
                      accept="*/*"
                    />
                    
                    <button 
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploadingLibraryFiles}
                      className="flex items-center py-2 px-3 rounded-full border border-dashed border-gray-300 cursor-pointer hover:border-dream-primary hover:bg-dream-secondary/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-1/2"
                    >
                      {isUploadingLibraryFiles ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-dream-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Загрузка...</span>
                        </>
                      ) : (
                        <>
                          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18 3H14C12.6744 3.00156 11.4035 3.52885 10.4662 4.46619C9.52885 5.40353 9.00156 6.6744 9 8V28C9 28.2652 9.10536 28.5196 9.29289 28.7071C9.48043 28.8946 9.73478 29 10 29C10.2652 29 10.5196 28.8946 10.7071 28.7071C10.8946 28.5196 11 28.2652 11 28V8C11.0009 7.20462 11.3172 6.44206 11.8796 5.87964C12.4421 5.31722 13.2046 5.00087 14 5H18C18.7954 5.00087 19.5579 5.31722 20.1204 5.87964C20.6828 6.44206 20.9991 7.20462 21 8V24C21 24.7956 20.6839 25.5587 20.1213 26.1213C19.5587 26.6839 18.7956 27 18 27C17.2044 27 16.4413 26.6839 15.8787 26.1213C15.3161 25.5587 15 24.7956 15 24V11C15 10.7348 15.1054 10.4804 15.2929 10.2929C15.4804 10.1054 15.7348 10 16 10C16.2652 10 16.5196 10.1054 16.7071 10.2929C16.8946 10.4804 17 10.7348 17 11V23C17 23.2652 17.1054 23.5196 17.2929 23.7071C17.4804 23.8946 17.7348 24 18 24C18.2652 24 18.5196 23.8946 18.7071 23.7071C18.8946 23.5196 19 23.2652 19 23V11C19 10.2044 18.6839 9.44129 18.1213 8.87868C17.5587 8.31607 16.7956 8 16 8C15.2044 8 14.4413 8.31607 13.8787 8.87868C13.3161 9.44129 13 10.2044 13 11V24C13 25.3261 13.5268 26.5979 14.4645 27.5355C15.4021 28.4732 16.6739 29 18 29C19.3261 29 20.5979 28.4732 21.5355 27.5355C22.4732 26.5979 23 25.3261 23 24V8C22.9984 6.6744 22.4712 5.40353 21.5338 4.46619C20.5965 3.52885 19.3256 3.00156 18 3Z" fill="#555454"/>
                          </svg>
                          <span>Загрузить файлы (макс. 50 файлов)</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
      <DeleteConfirmModal
        isOpen={deleteFileConfirm.isOpen}
        title="Удалить файл?"
        message={deleteFileConfirm.file ? `Вы уверены, что хотите удалить файл "${decodeFilename(deleteFileConfirm.file.originalName)}"?` : ''}
        onCancel={() => setDeleteFileConfirm({ isOpen: false, file: null })}
        onConfirm={handleDeleteFileConfirm}
      />
      <DeleteConfirmModal
        isOpen={deleteFolderConfirm.isOpen}
        title="Удалить папку?"
        message={deleteFolderConfirm.folder ? `Вы уверены, что хотите удалить папку "${deleteFolderConfirm.folder.name}"?` : ''}
        onCancel={() => setDeleteFolderConfirm({ isOpen: false, folder: null })}
        onConfirm={handleDeleteFolderConfirm}
      />
      <ToastContainer />
    </>
  );
};

export default LibrarySelectorBlock;

