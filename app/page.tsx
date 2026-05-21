'use client';
import { useEffect, useState } from 'react';
import { FileVideo, Music, Image, FileText, Loader2 } from 'lucide-react';

type BlobFile = {
  url: string;
  pathname: string;
  size: number;
  uploadedAt: string;
};

function fileType(pathname: string) {
  const ext = pathname.split('.').pop()?.toLowerCase() || '';
  if (['mp4', 'mov', 'avi', 'webm'].includes(ext)) return 'video';
  if (['mp3', 'wav', 'aac', 'm4a', 'ogg'].includes(ext)) return 'audio';
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext)) return 'image';
  return 'document';
}

function FileCard({ file }: { file: BlobFile }) {
  const type = fileType(file.pathname);
  const name = file.pathname.split('/').pop() || file.pathname;
  const size = (file.size / 1024).toFixed(1) + ' KB';

  const iconMap = {
    video: <FileVideo size={22} className="text-[#D4A017]" />,
    audio: <Music size={22} className="text-[#C1440E]" />,
    image: <Image size={22} className="text-emerald-400" />,
    document: <FileText size={22} className="text-blue-400" />,
  };

  return (
    <div className="card-hover bg-[#141418] border border-white/5 rounded-2xl overflow-hidden">
      {/* Preview area */}
      <div className="w-full bg-[#1E1E24] flex items-center justify-center" style={{ minHeight: 180 }}>
        {type === 'image' && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={file.url} alt={name} className="w-full object-cover" style={{ maxHeight: 220 }} />
        )}
        {type === 'video' && (
          <video controls className="w-full" style={{ maxHeight: 220 }}>
            <source src={file.url} />
          </video>
        )}
        {type === 'audio' && (
          <div className="flex flex-col items-center gap-4 p-6 w-full">
            <div className="w-16 h-16 rounded-full bg-[#C1440E]/20 flex items-center justify-center">
              <Music size={28} className="text-[#C1440E]" />
            </div>
            <audio controls className="w-full">
              <source src={file.url} />
            </audio>
          </div>
        )}
        {type === 'document' && (
          <div className="flex flex-col items-center gap-3 p-8">
            <FileText size={40} className="text-blue-400 opacity-60" />
            <span className="text-xs text-white/30">Document</span>
          </div>
        )}
      </div>

      {/* Meta */}
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="mt-0.5">{iconMap[type]}</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white/90 truncate">{name}</p>
            <p className="text-xs text-white/30 mt-0.5">
              {size} · {new Date(file.uploadedAt).toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' })}
            </p>
          </div>
        </div>
        {type === 'document' && (
          <a
            href={file.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block text-center text-xs py-2 rounded-lg bg-white/5 hover:bg-[#D4A017]/10 text-[#D4A017] transition-colors"
          >
            Open Document
          </a>
        )}
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const [files, setFiles] = useState<BlobFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'video' | 'audio' | 'image' | 'document'>('all');

  useEffect(() => {
    fetch('/api/files')
      .then((r) => r.json())
      .then((data) => {
        setFiles(data.blobs || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = filter === 'all' ? files : files.filter((f) => fileType(f.pathname) === filter);
  const counts = {
    all: files.length,
    video: files.filter((f) => fileType(f.pathname) === 'video').length,
    audio: files.filter((f) => fileType(f.pathname) === 'audio').length,
    image: files.filter((f) => fileType(f.pathname) === 'image').length,
    document: files.filter((f) => fileType(f.pathname) === 'document').length,
  };

  const filterBtns: { key: typeof filter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'video', label: 'Videos' },
    { key: 'audio', label: 'Audio' },
    { key: 'image', label: 'Images' },
    { key: 'document', label: 'Docs' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Hero text */}
        <div className="mb-14 fade-up">
          <p className="text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-3 font-medium">
            Creative Pulse Agency · KU Campaign
          </p>
          <h1
            className="text-5xl md:text-7xl font-black leading-none mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Africa's{' '}
            <span className="gold-shimmer">Creative</span>
            <br />Pulse
          </h1>
          <p className="text-white/40 max-w-xl mt-4 text-sm leading-relaxed">
            Campaign portfolio for the Department of Creative Arts, Theatre, Film and Media Studies
            at Kenyatta University. All uploaded media for the Africa's Creative Pulse campaign
            is accessible here.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10 fade-up stagger-1">
          {filterBtns.map((btn) => (
            <button
              key={btn.key}
              onClick={() => setFilter(btn.key)}
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all ${
                filter === btn.key
                  ? 'bg-[#D4A017] text-black'
                  : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
              }`}
            >
              {btn.label}
              <span className="ml-2 opacity-60">{counts[btn.key]}</span>
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        {loading ? (
          <div className="flex items-center justify-center py-32">
            <Loader2 size={28} className="text-[#D4A017] animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-5">
              <FileText size={30} className="text-white/20" />
            </div>
            <p className="text-white/30 text-sm">No files uploaded yet.</p>
            <a
              href="/upload"
              className="mt-4 text-xs text-[#D4A017] underline underline-offset-4"
            >
              Upload your first file →
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((file) => (
              <FileCard key={file.url} file={file} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
