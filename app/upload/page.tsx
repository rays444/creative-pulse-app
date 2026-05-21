'use client';
import { useRef, useState } from 'react';
import { Upload, CheckCircle, XCircle, Loader2, CloudUpload } from 'lucide-react';

type UploadStatus = 'idle' | 'uploading' | 'success' | 'error';

export default function UploadPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [message, setMessage] = useState('');
  const [uploadedUrl, setUploadedUrl] = useState('');

  const allowed = [
    'video/mp4', 'video/quicktime', 'video/webm',
    'audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/mp4',
    'image/jpeg', 'image/png', 'image/gif', 'image/webp',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  ];

  async function handleFile(file: File) {
    if (!allowed.includes(file.type)) {
      setStatus('error');
      setMessage('File type not supported. Please upload a video, audio, image, or document.');
      return;
    }
    if (file.size > 100 * 1024 * 1024) {
      setStatus('error');
      setMessage('File is too large. Maximum size is 100MB.');
      return;
    }

    setStatus('uploading');
    setMessage(`Uploading ${file.name}…`);

    try {
      const res = await fetch(`/api/upload?filename=${encodeURIComponent(file.name)}`, {
        method: 'POST',
        body: file,
      });
      const data = await res.json();

      if (res.ok && data.url) {
        setStatus('success');
        setMessage(`${file.name} uploaded successfully.`);
        setUploadedUrl(data.url);
      } else {
        setStatus('error');
        setMessage(data.error || 'Upload failed. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage('Network error. Please check your connection and try again.');
    }
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function onInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-2xl mx-auto">

        {/* Heading */}
        <div className="mb-12 fade-up">
          <p className="text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-3 font-medium">
            Campaign Media
          </p>
          <h1
            className="text-4xl md:text-5xl font-black mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Upload Files
          </h1>
          <p className="text-white/40 text-sm leading-relaxed">
            Upload videos, audio, images, or documents related to the Africa's Creative Pulse campaign.
            All files are stored securely and visible to your lecturer in the gallery.
          </p>
        </div>

        {/* Drop zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-3xl p-16 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 fade-up stagger-1 ${
            dragging
              ? 'border-[#D4A017] bg-[#D4A017]/5 scale-[1.01]'
              : 'border-white/10 bg-[#141418] hover:border-[#D4A017]/40 hover:bg-[#D4A017]/5'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            className="hidden"
            accept="video/*,audio/*,image/*,.pdf,.doc,.docx,.ppt,.pptx"
            onChange={onInputChange}
          />

          <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-colors ${dragging ? 'bg-[#D4A017]/20' : 'bg-white/5'}`}>
            <CloudUpload size={32} className={`transition-colors ${dragging ? 'text-[#D4A017]' : 'text-white/30'}`} />
          </div>

          <p className="text-white font-semibold mb-2">
            {dragging ? 'Drop it here' : 'Drag & drop your file here'}
          </p>
          <p className="text-white/30 text-sm mb-5">or click to browse from your device</p>

          <div className="flex flex-wrap justify-center gap-2">
            {['MP4', 'MOV', 'MP3', 'WAV', 'JPG', 'PNG', 'PDF', 'DOCX', 'PPTX'].map((ext) => (
              <span key={ext} className="px-2 py-1 bg-white/5 rounded-md text-xs text-white/30">
                {ext}
              </span>
            ))}
          </div>
          <p className="text-white/20 text-xs mt-4">Max file size: 100MB</p>
        </div>

        {/* Status */}
        {status !== 'idle' && (
          <div
            className={`mt-6 p-5 rounded-2xl flex items-start gap-4 fade-up ${
              status === 'uploading' ? 'bg-white/5' :
              status === 'success'  ? 'bg-emerald-500/10 border border-emerald-500/20' :
              'bg-red-500/10 border border-red-500/20'
            }`}
          >
            {status === 'uploading' && <Loader2 size={20} className="text-[#D4A017] animate-spin mt-0.5 shrink-0" />}
            {status === 'success'  && <CheckCircle size={20} className="text-emerald-400 mt-0.5 shrink-0" />}
            {status === 'error'    && <XCircle size={20} className="text-red-400 mt-0.5 shrink-0" />}
            <div>
              <p className="text-sm text-white/80">{message}</p>
              {status === 'success' && uploadedUrl && (
                <div className="mt-3 flex gap-3">
                  <a
                    href="/gallery"
                    className="text-xs text-[#D4A017] underline underline-offset-4"
                  >
                    View in gallery →
                  </a>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setStatus('idle');
                      setMessage('');
                      setUploadedUrl('');
                      if (inputRef.current) inputRef.current.value = '';
                    }}
                    className="text-xs text-white/30 underline underline-offset-4"
                  >
                    Upload another
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Guidelines */}
        <div className="mt-10 bg-[#141418] border border-white/5 rounded-2xl p-6 fade-up stagger-2">
          <p className="text-xs tracking-widest uppercase text-white/30 mb-4">Upload Guidelines</p>
          <ul className="space-y-3 text-sm text-white/50">
            <li className="flex items-start gap-2">
              <Upload size={14} className="text-[#D4A017] mt-0.5 shrink-0" />
              All uploaded content should be related to the Africa's Creative Pulse campaign.
            </li>
            <li className="flex items-start gap-2">
              <Upload size={14} className="text-[#D4A017] mt-0.5 shrink-0" />
              Label files clearly before uploading — e.g. TV_Script_Final.pdf or RadioAd_30sec.mp3.
            </li>
            <li className="flex items-start gap-2">
              <Upload size={14} className="text-[#D4A017] mt-0.5 shrink-0" />
              Video files must be in MP4 or MOV format for the best playback experience.
            </li>
            <li className="flex items-start gap-2">
              <Upload size={14} className="text-[#D4A017] mt-0.5 shrink-0" />
              Once uploaded, files appear immediately in the gallery for the lecturer to review.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
