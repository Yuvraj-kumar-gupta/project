import React, { useRef, useEffect } from 'react';
import { ArrowPathIcon, XCircleIcon } from './Icons';

interface ImageUploaderProps {
    placeholderText: string;
    className?: string;
    imageClassName?: string;
    imageSrc: string | null;
    onImageUpload: (data: { src: string; width: number; height: number; size: number }) => void;
    onClear: () => void;
    adaptiveHeight?: boolean;
}

const formatBytes = (bytes: number, decimals = 2) => {
    if (!+bytes) return '0 Bytes';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};


export const ImageUploader: React.FC<ImageUploaderProps> = ({ placeholderText, className = '', imageClassName = '', imageSrc, onImageUpload, onClear, adaptiveHeight = false }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        // This is a side-effect to revoke the object URL when the component unmounts or the src changes.
        // The parent component is now responsible for the object URL's lifecycle.
        return () => {
            if (imageSrc && imageSrc.startsWith('blob:')) {
               // The parent component will manage this lifecycle.
            }
        };
    }, [imageSrc]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const newImageUrl = URL.createObjectURL(file);
            
            const img = new Image();
            img.onload = () => {
                onImageUpload({
                    src: newImageUrl,
                    width: img.naturalWidth,
                    height: img.naturalHeight,
                    size: file.size
                });
                // The parent now 'owns' the object URL, so we don't revoke it here.
            };
            img.src = newImageUrl;
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div
            className={`relative group w-full transition-all duration-300 ease-in-out ${className}`}
        >
            <input
                type="file"
                accept="image/png, image/jpeg, image/jpg, image/gif"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                aria-hidden="true"
            />
            {imageSrc ? (
                <div className={`w-full rounded-2xl overflow-hidden bg-page-bg-light dark:bg-page-bg-dark ${imageClassName} ${adaptiveHeight ? '' : 'h-full'}`}>
                    <img
                        src={imageSrc}
                        alt="Uploaded content"
                        className={`w-full object-contain ${adaptiveHeight ? 'h-auto' : 'h-full'}`}
                    />
                </div>
            ) : (
                 <div 
                    className="w-full h-full flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-800/50 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl p-4 text-center cursor-pointer transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                    onClick={handleUploadClick}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && handleUploadClick()}
                >
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{placeholderText}</p>
                    <button
                        type="button"
                        className="px-3 py-1.5 bg-accent-light hover:bg-accent-light/80 text-white text-xs font-semibold rounded-md transition-colors"
                    >
                        Upload Image
                    </button>
                </div>
            )}
            
            {/* {imageSrc && (
                <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                   <button onClick={handleUploadClick} title="Replace Image" className="p-2 text-white bg-gray-900/70 hover:bg-black/70 rounded-md transition-colors backdrop-blur-sm">
                       <ArrowPathIcon className="w-4 h-4" />
                   </button>
                   <button onClick={onClear} title="Remove Image" className="p-2 text-white bg-gray-900/70 hover:bg-black/70 rounded-md transition-colors backdrop-blur-sm">
                       <XCircleIcon className="w-4 h-4" />
                   </button>
                </div>
            )} */}
        </div>
    );
};