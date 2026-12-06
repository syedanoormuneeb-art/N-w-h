import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Expand,
  Loader2,
  Plus,
  RefreshCw,
  SwitchCamera,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { MotionButton } from './MotionButtons';

export interface ReferenceImageItem {
  localId: string;
  fileName: string;
  previewUrl: string;
  mimeType: string;
  sizeBytes: number;
  uploadStatus: 'uploading' | 'ready' | 'error';
  remoteUrl?: string;
  errorMessage?: string;
}

interface ReferenceUploadSectionProps {
  images: ReferenceImageItem[];
  onChangeImages: React.Dispatch<React.SetStateAction<ReferenceImageItem[]>>;
  description: string;
  onChangeDescription: (value: string) => void;
}

const MAX_IMAGES = 4;
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const ReferenceUploadSection: React.FC<ReferenceUploadSectionProps> = ({
  images,
  onChangeImages,
  description,
  onChangeDescription,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);
  const fallbackCameraInputRef = useRef<HTMLInputElement>(null);

  const [replaceTargetId, setReplaceTargetId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [recentSuccess, setRecentSuccess] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<ReferenceImageItem | null>(null);

  // Camera modal state (only initialized when user clicks "Take a Photo")
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraFacing, setCameraFacing] = useState<'environment' | 'user'>('environment');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCameraStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraReady(false);
  }, []);

  const startCameraStream = useCallback(
    async (facing: 'environment' | 'user') => {
      stopCameraStream();
      setCameraError(null);
      setCameraReady(false);

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError(
          'Live camera access is not supported in this browser. You can capture or select a photo using the upload option below.'
        );
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: facing } },
          audio: false,
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => undefined);
        }
        setCameraReady(true);
      } catch {
        setCameraError(
          'Camera permission was denied or no camera was detected. Use the upload option below to select or take a photo.'
        );
      }
    },
    [stopCameraStream]
  );

  useEffect(() => {
    if (!cameraOpen) {
      stopCameraStream();
      return;
    }
    startCameraStream(cameraFacing);
    return () => stopCameraStream();
  }, [cameraOpen, cameraFacing, startCameraStream, stopCameraStream]);

  const uploadToServer = useCallback(
    async (localId: string, dataUrl: string, fileName: string) => {
      try {
        const response = await fetch('/api/references', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageDataUrl: dataUrl, fileName }),
        });

        const payload = (await response.json()) as { url?: string; error?: string };
        if (!response.ok || !payload.url) {
          throw new Error(payload.error || 'Could not upload reference image.');
        }

        onChangeImages((prev) =>
          prev.map((img) =>
            img.localId === localId
              ? { ...img, uploadStatus: 'ready', remoteUrl: payload.url, errorMessage: undefined }
              : img
          )
        );
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Upload failed.';
        onChangeImages((prev) =>
          prev.map((img) =>
            img.localId === localId ? { ...img, uploadStatus: 'error', errorMessage: msg } : img
          )
        );
      }
    },
    [onChangeImages]
  );

  const processImageDataUrl = useCallback(
    (dataUrl: string, fileName: string, mimeType: string, sizeBytes: number, targetReplaceId?: string | null) => {
      const localId = targetReplaceId || `ref-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      const nextItem: ReferenceImageItem = {
        localId,
        fileName,
        previewUrl: dataUrl,
        mimeType,
        sizeBytes,
        uploadStatus: 'uploading',
      };

      onChangeImages((prev) => {
        if (targetReplaceId) {
          return prev.map((item) => (item.localId === targetReplaceId ? nextItem : item));
        }
        if (prev.length >= MAX_IMAGES) return prev;
        return [...prev, nextItem];
      });

      setValidationError(null);
      setRecentSuccess(true);
      uploadToServer(localId, dataUrl, fileName);
    },
    [onChangeImages, uploadToServer]
  );

  const handleFiles = useCallback(
    (fileList: FileList | null, targetReplaceId?: string | null) => {
      if (!fileList || fileList.length === 0) return;
      setValidationError(null);

      const file = fileList[0];
      const lowerName = file.name.toLowerCase();
      const validExt = /\.(jpg|jpeg|png|webp)$/i.test(lowerName);
      const validMime = ALLOWED_MIME_TYPES.has(file.type.toLowerCase());

      if (!validMime && !validExt) {
        setValidationError('Please upload a JPG, JPEG, PNG, or WEBP image.');
        return;
      }

      if (file.size > MAX_BYTES) {
        setValidationError(
          `Image "${file.name}" is ${formatBytes(file.size)}. Please choose an image under 5 MB.`
        );
        return;
      }

      if (!targetReplaceId && images.length >= MAX_IMAGES) {
        setValidationError(`You can attach up to ${MAX_IMAGES} reference images per request.`);
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || '');
        if (!result.startsWith('data:image/')) {
          setValidationError('Could not read the selected image file.');
          return;
        }
        processImageDataUrl(result, file.name, file.type || 'image/jpeg', file.size, targetReplaceId);
      };
      reader.readAsDataURL(file);
    },
    [images.length, processImageDataUrl]
  );

  const handleCapturePhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;

    const canvas = document.createElement('canvas');
    const maxDim = 1800;
    let width = video.videoWidth;
    let height = video.videoHeight;

    if (width > maxDim || height > maxDim) {
      const ratio = Math.min(maxDim / width, maxDim / height);
      width = Math.round(width * ratio);
      height = Math.round(height * ratio);
    }

    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, width, height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    const approxBytes = Math.round((dataUrl.length * 3) / 4);
    const stamp = new Date().toISOString().slice(11, 19).replace(/:/g, '');
    const fileName = `camera-reference-${stamp}.jpg`;

    setCameraOpen(false);
    processImageDataUrl(dataUrl, fileName, 'image/jpeg', approxBytes);
  };

  const handleRemoveImage = (localId: string) => {
    onChangeImages((prev) => prev.filter((img) => img.localId !== localId));
    if (images.length <= 1) {
      setRecentSuccess(false);
    }
  };

  const handleReplaceClick = (localId: string) => {
    setReplaceTargetId(localId);
    replaceInputRef.current?.click();
  };

  return (
    <div className="pt-4 border-t border-[#F1EAE4]/10 space-y-5">
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-2xl sm:text-[1.75rem] font-medium text-[#F1EAE4] leading-tight">
            Have a Design in Mind?
          </h2>
          <p className="text-sm text-[#B8AFB5] mt-1">
            Upload a design you love and tell us how you&apos;d like yours to look.
          </p>
        </div>
        {images.length > 0 && (
          <span className="text-xs text-[#D9C9B8] font-mono-tabular">
            {images.length} / {MAX_IMAGES} added
          </span>
        )}
      </div>

      {/* Hidden File Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = '';
        }}
        className="sr-only"
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        onChange={(e) => {
          handleFiles(e.target.files, replaceTargetId);
          setReplaceTargetId(null);
          e.target.value = '';
        }}
        className="sr-only"
      />
      <input
        ref={fallbackCameraInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        capture="environment"
        onChange={(e) => {
          setCameraOpen(false);
          handleFiles(e.target.files);
          e.target.value = '';
        }}
        className="sr-only"
      />

      {/* Drag & Drop + Upload + Camera Dropzone (shown when empty or adding more) */}
      {images.length < MAX_IMAGES && (
        <motion.div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          animate={{
            scale: isDragging ? 1.01 : 1,
            borderColor: isDragging ? 'rgba(184, 140, 154, 0.75)' : 'rgba(241, 234, 228, 0.16)',
          }}
          transition={{ duration: 0.2 }}
          className={`rounded-2xl border border-dashed p-6 sm:p-8 text-center transition-colors ${
            isDragging ? 'bg-[#363039]' : 'bg-[#211F24]/80 hover:border-[#B88C9A]/50'
          }`}
        >
          <div className="max-w-md mx-auto flex flex-col items-center">
            <motion.div
              whileHover={{ scale: 1.06, rotate: 3 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              className="w-12 h-12 rounded-xl bg-[#302B32] border border-[#F1EAE4]/12 flex items-center justify-center mb-3.5"
            >
              <Upload className="w-5 h-5 text-[#B88C9A]" />
            </motion.div>

            <p className="text-sm font-medium text-[#F1EAE4]">
              {images.length === 0
                ? 'Drag and drop a reference design here, or choose an option below'
                : 'Add another reference image'}
            </p>
            <p className="text-xs text-[#B8AFB5] mt-1 mb-5">
              Supports JPG, JPEG, PNG, and WEBP · Up to 5 MB per image
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <MotionButton
                type="button"
                variant="beige"
                size="md"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-4 h-4" />
                <span>{images.length === 0 ? 'Upload from Device' : 'Upload Another Image'}</span>
              </MotionButton>

              <MotionButton
                type="button"
                variant="secondary"
                size="md"
                tiltOnHover
                onClick={() => setCameraOpen(true)}
              >
                <Camera className="w-4 h-4 text-[#B88C9A]" />
                <span>Take a Photo</span>
              </MotionButton>
            </div>
          </div>
        </motion.div>
      )}

      {/* Validation / File Error Feedback */}
      <AnimatePresence>
        {validationError && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="rounded-xl bg-[#3A2830] border border-[#B88C9A]/45 px-4 py-3 text-xs sm:text-sm text-[#F1EAE4] flex items-center gap-2.5"
          >
            <AlertCircle className="w-4 h-4 text-[#B88C9A] shrink-0" />
            <span>{validationError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Confirmation Banner */}
      <AnimatePresence>
        {recentSuccess && images.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 text-xs sm:text-sm text-[#D9C9B8]"
          >
            <CheckCircle2 className="w-4 h-4 text-[#B88C9A] shrink-0" />
            <span>Reference image added successfully.</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Preview Grid (Original Aspect Ratio Preserved) */}
      <AnimatePresence>
        {images.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {images.map((img) => (
              <motion.div
                key={img.localId}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl bg-[#211F24] border border-[#F1EAE4]/12 overflow-hidden flex flex-col justify-between"
              >
                {/* Preview Container maintaining natural aspect ratio */}
                <div className="relative bg-[#1B191E] p-3 flex items-center justify-center min-h-[180px] max-h-[280px]">
                  <img
                    src={img.previewUrl}
                    alt={`Reference preview: ${img.fileName}`}
                    className="max-h-[250px] w-auto max-w-full object-contain rounded-lg"
                  />

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setZoomedImage(img)}
                    aria-label={`Preview ${img.fileName} larger`}
                    className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#211F24]/85 border border-[#F1EAE4]/15 text-[#F1EAE4] hover:border-[#B88C9A] flex items-center justify-center cursor-pointer"
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </motion.button>
                </div>

                {/* Metadata & Controls */}
                <div className="p-3.5 space-y-3 border-t border-[#F1EAE4]/8">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#F1EAE4] truncate font-medium">{img.fileName}</span>
                    <span className="text-[#B8AFB5] font-mono-tabular shrink-0">
                      {formatBytes(img.sizeBytes)}
                    </span>
                  </div>

                  {/* Upload Status Indicator (Icon + Text) */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    {img.uploadStatus === 'uploading' && (
                      <span className="inline-flex items-center gap-1.5 text-[#D9C9B8]">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#B88C9A]" />
                        <span>Preparing WhatsApp image link...</span>
                      </span>
                    )}
                    {img.uploadStatus === 'ready' && (
                      <span className="inline-flex items-center gap-1.5 text-[#D9C9B8]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B88C9A]" />
                        <span>Ready to share in WhatsApp</span>
                      </span>
                    )}
                    {img.uploadStatus === 'error' && (
                      <div className="flex items-center justify-between gap-2 w-full">
                        <span className="inline-flex items-center gap-1.5 text-[#E5A3B3]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{img.errorMessage || 'Link upload failed'}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onChangeImages((prev) =>
                              prev.map((item) =>
                                item.localId === img.localId
                                  ? { ...item, uploadStatus: 'uploading', errorMessage: undefined }
                                  : item
                              )
                            );
                            uploadToServer(img.localId, img.previewUrl, img.fileName);
                          }}
                          className="text-[#B88C9A] hover:text-[#F1EAE4] underline cursor-pointer shrink-0"
                        >
                          Retry
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Replace / Remove Actions */}
                  <div className="flex items-center gap-2 pt-1">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleReplaceClick(img.localId)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#302B32] border border-[#F1EAE4]/12 hover:border-[#D9C9B8]/50 text-xs text-[#F1EAE4] cursor-pointer transition-colors"
                    >
                      <RefreshCw className="w-3 h-3 text-[#D9C9B8]" />
                      <span>Replace</span>
                    </motion.button>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleRemoveImage(img.localId)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#302B32] border border-[#F1EAE4]/12 hover:border-[#B88C9A]/60 text-xs text-[#B8AFB5] hover:text-[#F1EAE4] cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3 h-3 text-[#B88C9A]" />
                      <span>Remove</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Quick "Upload another" card when < MAX_IMAGES */}
            {images.length < MAX_IMAGES && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[180px] rounded-xl border border-dashed border-[#F1EAE4]/15 hover:border-[#B88C9A]/55 bg-[#211F24]/45 flex flex-col items-center justify-center gap-2 p-6 text-center cursor-pointer transition-colors"
              >
                <Plus className="w-5 h-5 text-[#B88C9A]" />
                <span className="text-sm font-medium text-[#F1EAE4]">
                  Upload another reference image
                </span>
                <span className="text-xs text-[#B8AFB5]">
                  Up to {MAX_IMAGES - images.length} more allowed
                </span>
              </motion.button>
            )}
          </div>
        )}
      </AnimatePresence>

      {/* Reference Description Field */}
      <div>
        <label
          htmlFor="reference-description"
          className="block text-sm font-medium text-[#F1EAE4] mb-1"
        >
          What Do You Like About This Design?
        </label>
        <p className="text-xs text-[#B8AFB5] mb-2">
          Optional — share what to keep or change (layout, preferred colors, your text, logo, or photos).
        </p>
        <textarea
          id="reference-description"
          rows={3}
          value={description}
          onChange={(e) => onChangeDescription(e.target.value)}
          placeholder="Tell us what you'd like to keep or change. For example: I like the layout and colors, but I want my own text, logo, and pictures."
          className="w-full rounded-lg bg-[#211F24] border border-[#F1EAE4]/12 px-3.5 py-2.5 text-sm text-[#F1EAE4] placeholder:text-[#B8AFB5]/50 focus:outline-none focus:border-[#B88C9A] transition-colors"
        />
      </div>

      {/* Camera Capture Modal */}
      <AnimatePresence>
        {cameraOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCameraOpen(false)}
            className="fixed inset-0 z-50 bg-[#141216]/85 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Take a reference photo"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-[#302B32] border border-[#F1EAE4]/15 p-5 sm:p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-2xl text-[#F1EAE4]">Take a Photo</h3>
                  <p className="text-xs text-[#B8AFB5]">
                    Capture a design reference from print, screen, or sketch.
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCameraOpen(false)}
                  aria-label="Close camera"
                  className="w-9 h-9 rounded-full bg-[#211F24] border border-[#F1EAE4]/15 text-[#F1EAE4] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              {cameraError ? (
                <div className="rounded-xl bg-[#211F24] border border-[#B88C9A]/35 p-6 text-center space-y-4">
                  <AlertCircle className="w-7 h-7 text-[#B88C9A] mx-auto" />
                  <p className="text-sm text-[#F1EAE4] leading-relaxed">{cameraError}</p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <MotionButton
                      type="button"
                      variant="primary"
                      size="md"
                      onClick={() => fallbackCameraInputRef.current?.click()}
                    >
                      <Camera className="w-4 h-4" />
                      <span>Use Device Camera / Photo</span>
                    </MotionButton>
                    <MotionButton
                      type="button"
                      variant="secondary"
                      size="md"
                      onClick={() => {
                        setCameraOpen(false);
                        fileInputRef.current?.click();
                      }}
                    >
                      <Upload className="w-4 h-4" />
                      <span>Choose File</span>
                    </MotionButton>
                  </div>
                </div>
              ) : (
                <>
                  <div className="relative rounded-xl overflow-hidden bg-[#1B191E] aspect-[4/3] flex items-center justify-center border border-[#F1EAE4]/10">
                    <video
                      ref={videoRef}
                      playsInline
                      muted
                      className="w-full h-full object-contain"
                    />
                    {!cameraReady && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-xs text-[#B8AFB5]">
                        <Loader2 className="w-5 h-5 animate-spin text-[#B88C9A]" />
                        <span>Starting camera...</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <MotionButton
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() =>
                        setCameraFacing((prev) => (prev === 'environment' ? 'user' : 'environment'))
                      }
                    >
                      <SwitchCamera className="w-4 h-4" />
                      <span>Switch Camera</span>
                    </MotionButton>

                    <div className="flex items-center gap-2.5">
                      <MotionButton
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => fallbackCameraInputRef.current?.click()}
                      >
                        Upload Instead
                      </MotionButton>
                      <MotionButton
                        type="button"
                        variant="primary"
                        size="md"
                        disabled={!cameraReady}
                        onClick={handleCapturePhoto}
                      >
                        <Camera className="w-4 h-4" />
                        <span>Capture Photo</span>
                      </MotionButton>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Large Image Lightbox Preview */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedImage(null)}
            className="fixed inset-0 z-50 bg-[#141216]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={zoomedImage.fileName}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl max-h-[85vh] rounded-2xl bg-[#211F24] border border-[#F1EAE4]/15 p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                aria-label="Close preview"
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#302B32] border border-[#F1EAE4]/20 text-[#F1EAE4] flex items-center justify-center cursor-pointer hover:border-[#B88C9A]"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={zoomedImage.previewUrl}
                alt={zoomedImage.fileName}
                className="max-h-[78vh] w-auto max-w-full object-contain rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
