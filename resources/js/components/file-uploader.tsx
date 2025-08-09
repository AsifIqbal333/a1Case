import { Button } from '@/components/ui/button';
import { cn, getFileTypeFromUrl } from '@/lib/utils';
import { File, FileText, Image, Upload, Video, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface UploadedFile {
    id: string;
    file: File;
    url: string;
    type: 'image' | 'video' | 'document' | 'other';
}

type FileType = 'image' | 'video' | 'document' | 'pdf' | 'audio' | 'text' | 'all';

interface FileUploaderProps {
    name: string;
    value?: File[] | null;
    initialPreview?: string[];
    onChange?: (files: File[], oldFiles: string[]) => void;
    error?: string;
    className?: string;
    multiple?: boolean;
    allowedTypes?: FileType | FileType[];
    maxFileSize?: number; // in MB
    heading?: string;
    description?: string;
}

export default function FileUploader({
    name,
    value,
    initialPreview = [],
    onChange,
    error,
    className = '',
    multiple = true,
    allowedTypes = 'image', // Default to image for backward compatibility
    maxFileSize = 10, // Default 10MB
    heading,
    description,
}: FileUploaderProps) {
    const [files, setFiles] = useState<UploadedFile[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // File type configurations
    const fileTypeConfig = {
        image: {
            accept: 'image/*',
            mimeTypes: ['image/'],
            icon: Image,
            label: 'Image',
            pluralLabel: 'Images',
        },
        video: {
            accept: 'video/*',
            mimeTypes: ['video/'],
            icon: Video,
            label: 'Video',
            pluralLabel: 'Videos',
        },
        document: {
            accept: '.doc,.docx,.pdf,.txt,.rtf',
            mimeTypes: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/'],
            icon: FileText,
            label: 'Document',
            pluralLabel: 'Documents',
        },
        pdf: {
            accept: '.pdf',
            mimeTypes: ['application/pdf'],
            icon: FileText,
            label: 'PDF',
            pluralLabel: 'PDFs',
        },
        audio: {
            accept: 'audio/*',
            mimeTypes: ['audio/'],
            icon: File,
            label: 'Audio',
            pluralLabel: 'Audio Files',
        },
        text: {
            accept: '.txt,.csv,.json,.xml',
            mimeTypes: ['text/'],
            icon: FileText,
            label: 'Text File',
            pluralLabel: 'Text Files',
        },
        all: {
            accept: '*/*',
            mimeTypes: [],
            icon: File,
            label: 'File',
            pluralLabel: 'Files',
        },
    };

    // Get allowed file types array
    const getAllowedTypesArray = (): FileType[] => {
        return Array.isArray(allowedTypes) ? allowedTypes : [allowedTypes];
    };

    // Get accept attribute for input
    const getAcceptAttribute = (): string => {
        const types = getAllowedTypesArray();
        if (types.includes('all')) return '*/*';

        return types.map((type) => fileTypeConfig[type]?.accept || '*/*').join(',');
    };

    // Check if file type is allowed
    const isFileTypeAllowed = (file: File): boolean => {
        const types = getAllowedTypesArray();
        if (types.includes('all')) return true;

        return types.some((type) => {
            const config = fileTypeConfig[type];
            if (!config) return false;

            return config.mimeTypes.some((mimeType) => file.type.startsWith(mimeType) || file.type === mimeType);
        });
    };

    // Get file type category
    const getFileType = (file: File): 'image' | 'video' | 'document' | 'other' => {
        if (file.type.startsWith('image/')) return 'image';
        if (file.type.startsWith('video/')) return 'video';
        if (file.type.startsWith('application/') || file.type.startsWith('text/')) return 'document';
        return 'other';
    };

    // Get display content based on allowed types
    const getDisplayContent = () => {
        const types = getAllowedTypesArray();

        if (heading && description) {
            return { heading, description };
        }

        if (types.length === 1) {
            const config = fileTypeConfig[types[0]];
            return {
                heading: `Upload ${multiple ? config.pluralLabel : config.label}`,
                description: `Upload or drag and drop ${multiple ? config.pluralLabel.toLowerCase() : `${config.label.toLowerCase()}`} here`,
            };
        } else {
            const labels = types.map((type) => fileTypeConfig[type]?.pluralLabel.toLowerCase() || 'files');
            const joinedLabels = labels.length > 1 ? `${labels.slice(0, -1).join(', ')} or ${labels[labels.length - 1]}` : labels[0];

            return {
                heading: `Upload ${multiple ? 'Files' : 'File'}`,
                description: `Upload or drag and drop ${joinedLabels} here`,
            };
        }
    };

    // Get appropriate icon
    const getIcon = () => {
        const types = getAllowedTypesArray();
        if (types.length === 1) {
            const IconComponent = fileTypeConfig[types[0]]?.icon || Upload;
            return IconComponent;
        }
        return Upload;
    };

    // Initialize from initialPreview and value
    useEffect(() => {
        const initialFiles: UploadedFile[] = [];

        // Add preview files from initialPreview
        if (initialPreview && initialPreview.length) {
            const previewsToAdd = multiple ? initialPreview : initialPreview.slice(0, 1);
            previewsToAdd.forEach((url, index) => {
                const fileType = getFileTypeFromUrl(url);
                initialFiles.push({
                    id: `initial-${index}`,
                    file: null as unknown as File, // These are just for preview
                    url,
                    type: fileType,
                });
            });
        }

        // Add any files already in the form value
        if (value && value.length) {
            const filesToAdd = multiple ? Array.from(value) : Array.from(value).slice(0, 1);
            filesToAdd.forEach((file) => {
                if (isFileTypeAllowed(file)) {
                    const id = String(Date.now() + Math.random());
                    const url = URL.createObjectURL(file);
                    const type = getFileType(file);
                    initialFiles.push({ id, file, url, type });
                }
            });
        }

        if (initialFiles.length) {
            setFiles(initialFiles);
        }
    }, [multiple]);

    const processFiles = (fileList: FileList | File[]): UploadedFile[] => {
        const newFiles: UploadedFile[] = [];
        const filesToProcess = multiple ? Array.from(fileList) : Array.from(fileList).slice(0, 1);

        filesToProcess.forEach((file) => {
            // Check if file type is allowed
            if (!isFileTypeAllowed(file)) {
                console.warn(`File type ${file.type} is not allowed`);
                return;
            }

            // Check file size
            if (file.size > maxFileSize * 1024 * 1024) {
                console.warn(`File size exceeds ${maxFileSize}MB limit`);
                return;
            }

            const id = String(Date.now() + Math.random());
            const url = URL.createObjectURL(file);
            const type = getFileType(file);
            newFiles.push({ id, file, url, type });
        });

        return newFiles;
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const fileList = e.target.files;
        if (!fileList) return;

        const newFiles = processFiles(fileList);
        const updatedFiles = multiple ? [...files, ...newFiles] : newFiles;
        setFiles(updatedFiles);

        // Notify parent component about the change
        handleFileChanges(updatedFiles);

        // Reset file input
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();

        const fileList = e.dataTransfer.files;
        if (!fileList) return;

        const newFiles = processFiles(fileList);
        const updatedFiles = multiple ? [...files, ...newFiles] : newFiles;
        setFiles(updatedFiles);

        // Notify parent component about the change
        handleFileChanges(updatedFiles);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    const handleUploadClick = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleDeleteFile = (id: string) => {
        const updatedFiles = files.filter((file) => file.id !== id);
        setFiles(updatedFiles);

        // Notify parent component about the change
        handleFileChanges(updatedFiles);
    };

    const handleFileChanges = (updatedFiles: UploadedFile[]) => {
        // updatedFiles.map((item) => console.log(typeof item.file));
        if (onChange) {
            // instanceof File
            const filesOnly = updatedFiles.filter((file) => file.file).map((file) => file.file);
            const oldFiles = updatedFiles.filter((file) => !file.file).map((file) => file.url);
            onChange(filesOnly, oldFiles);
        }
    };

    const displayContent = getDisplayContent();
    const IconComponent = getIcon();

    const renderFilePreview = (file: UploadedFile) => {
        const isImage = file.type === 'image';
        const isVideo = file.type === 'video';

        return (
            <div key={file.id} className="group relative overflow-hidden rounded-lg border border-gray-200">
                {isImage && <img src={file.url} alt="File preview" className="h-40 w-full object-cover" />}
                {isVideo && <video src={file.url} className="h-40 w-full object-cover" controls={true} muted />}
                {!isImage && !isVideo && (
                    <div className="flex h-40 w-full items-center justify-center bg-gray-50">
                        <div className="text-center">
                            <File className="mx-auto mb-2 h-8 w-8 text-gray-400" />
                            <p className="max-w-full truncate px-2 text-xs text-gray-500">{file.file?.name || 'File'}</p>
                        </div>
                    </div>
                )}
                <Button
                    type="button"
                    onClick={() => handleDeleteFile(file.id)}
                    className="absolute top-2 right-2 size-6 cursor-pointer rounded-full bg-red-500 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100 hover:bg-red-500 hover:text-white"
                    aria-label="Delete file"
                    size={'icon'}
                    variant={'outline'}
                >
                    <X className="h-3 w-3" />
                </Button>
            </div>
        );
    };

    return (
        <div className={cn('w-full p-4', className)}>
            <div className="flex flex-col gap-6">
                {error && <p className="text-sm text-red-500">{error}</p>}

                <div className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-4 transition-colors hover:border-gray-400">
                    <input
                        type="file"
                        name={name}
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept={getAcceptAttribute()}
                        multiple={multiple}
                        className="hidden"
                    />
                    <div
                        className="flex h-full w-full flex-col items-center justify-center gap-4 p-8"
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onClick={handleUploadClick}
                    >
                        <div className="rounded-full bg-gray-100 p-4">
                            <IconComponent className="h-6 w-6 text-gray-500" />
                        </div>
                        <div className="text-center">
                            <p className="mb-2 text-sm text-gray-600">{displayContent.description}</p>
                            <Button type="button" variant="outline" onClick={handleUploadClick} className="mt-3">
                                {displayContent.heading}
                            </Button>
                        </div>
                    </div>
                </div>

                {files.length > 0 && (
                    <div
                        className={cn(
                            'z-99999 grid gap-4',
                            multiple ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'mx-auto max-w-xs grid-cols-1',
                        )}
                    >
                        {files.map(renderFilePreview)}
                    </div>
                )}
            </div>
        </div>
    );
}
