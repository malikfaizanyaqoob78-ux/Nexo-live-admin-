import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ImagePlus,
  Video,
  Save,
  Trash2,
  Pencil,
  X,
  AlertCircle,
  CheckCircle2,
  Play,
  Square,
  Maximize2,
  Gift,
  FlaskConical,
} from 'lucide-react';
import type { GiftArtworkKey, GiftCategory, GiftRecord } from '../types/admin';
import { GiftArtwork, ToggleSwitch } from '../components/SharedUI';

interface GiftsViewProps {
  gifts: GiftRecord[];
  globalSearch: string;
  onCreateGift: (payload: Omit<GiftRecord, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onUpdateGift: (id: string, patch: Partial<GiftRecord>) => Promise<void>;
  onDeleteGift: (id: string) => Promise<void>;
}

// Keep combined payload safely under Firestore's 1 MiB document limit (no Firebase Storage).
const MAX_THUMB_CHARS = 120_000;
const MAX_INPUT_VIDEO_BYTES = 15 * 1024 * 1024; // Accept up to 15 MB input (auto-compressed in browser)
const MAX_VIDEO_CHARS = 700_000; // ~525 KB raw binary -> ~700 KB base64
const MAX_COMBINED_MEDIA_CHARS = 820_000;

function formatExactError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err ?? 'Unknown error');
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.error === 'string') {
      const codePart = parsed.code ? `[${parsed.code}] ` : '';
      const pathPart = parsed.path ? ` | path: ${parsed.path}` : '';
      const email = parsed.authInfo?.email ?? 'signed-out';
      const verified = String(parsed.authInfo?.emailVerified ?? false);
      return `${codePart}${parsed.error}${pathPart} | user: ${email} (verified: ${verified})`;
    }
  } catch {
    // Plain error string
  }
  return raw;
}

function approxKbFromBase64(dataUrl: string): string {
  const commaIdx = dataUrl.indexOf(',');
  const b64Len = commaIdx >= 0 ? dataUrl.length - commaIdx - 1 : dataUrl.length;
  return ((b64Len * 0.75) / 1024).toFixed(1);
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error(`Could not read file "${file.name}".`));
    reader.readAsDataURL(file);
  });
}

async function compressThumbnailToBase64(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error(`Invalid thumbnail file type "${file.type || 'unknown'}". Select PNG, JPG, WEBP, or GIF.`);
  }

  // Keep small animated GIFs directly as base64
  if (file.type === 'image/gif') {
    if (file.size > 90 * 1024) {
      throw new Error(
        `GIF is ${(file.size / 1024).toFixed(0)} KB. Keep GIFs under 90 KB or choose PNG/JPG/WEBP for auto-compression.`
      );
    }
    const gifData = await readFileAsDataUrl(file);
    if (gifData.length > MAX_THUMB_CHARS) {
      throw new Error('GIF base64 exceeds 120 KB limit. Please choose a smaller file.');
    }
    return gifData;
  }

  const rawDataUrl = await readFileAsDataUrl(file);
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Could not decode selected thumbnail image. Try PNG or JPG.'));
    el.src = rawDataUrl;
  });

  const render = (maxDim: number, quality: number, mime: string, fillDark: boolean): string => {
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height, 1));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas compression is unavailable in this browser.');
    if (fillDark) {
      ctx.fillStyle = '#180a33';
      ctx.fillRect(0, 0, width, height);
    }
    ctx.drawImage(img, 0, 0, width, height);
    return canvas.toDataURL(mime, quality);
  };

  let out = render(160, 0.72, 'image/webp', false);
  if (!out.startsWith('data:image/webp') || out.length > MAX_THUMB_CHARS) {
    out = render(160, 0.68, 'image/jpeg', true);
  }
  if (out.length > MAX_THUMB_CHARS) {
    out = render(128, 0.6, 'image/jpeg', true);
  }
  if (out.length > MAX_THUMB_CHARS) {
    out = render(96, 0.5, 'image/jpeg', true);
  }
  if (out.length > MAX_THUMB_CHARS) {
    throw new Error(
      `Compressed thumbnail is still ${approxKbFromBase64(out)} KB. Choose a simpler or smaller image.`
    );
  }
  return out;
}

function pickSupportedVideoMime(includeAudio = true): string {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = includeAudio
    ? [
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp8,opus',
        'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
        'video/webm;codecs=vp9',
        'video/webm;codecs=vp8',
        'video/webm',
        'video/mp4',
      ]
    : [
        'video/webm;codecs=vp9',
        'video/webm;codecs=vp8',
        'video/webm',
        'video/mp4',
      ];
  for (const mime of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(mime)) return mime;
    } catch {
      // Try next codec
    }
  }
  return '';
}

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const win = window as Window & { webkitAudioContext?: typeof AudioContext };
  return window.AudioContext || win.webkitAudioContext || null;
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not convert compressed video to base64.'));
    reader.readAsDataURL(blob);
  });
}

function formatSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

interface CompressionPass {
  maxDim: number;
  fps: number;
  maxDurationSec: number;
  videoBitsPerSecond: number;
  audioBitsPerSecond: number;
}

async function runVideoCompressionPass(
  objectUrl: string,
  mimeType: string,
  pass: CompressionPass,
  passIndex: number,
  totalPasses: number,
  onProgress: (percent: number, label: string) => void
): Promise<Blob> {
  const video = document.createElement('video');
  // Keep element unmuted so Web Audio API captures the real audio track.
  // Audio is routed only to MediaStreamAudioDestinationNode (not speakers),
  // so compression stays silent while keeping sound in the saved video.
  video.muted = false;
  video.volume = 1;
  video.playsInline = true;
  video.preload = 'auto';
  video.src = objectUrl;

  let videoStream: MediaStream | null = null;
  let combinedStream: MediaStream | null = null;
  let audioCtx: AudioContext | null = null;
  let audioDest: MediaStreamAudioDestinationNode | null = null;
  let audioSource: MediaElementAudioSourceNode | null = null;
  let rafId: number | null = null;
  let timerId: number | null = null;

  try {
    await new Promise<void>((resolve, reject) => {
      const onLoaded = () => {
        cleanup();
        resolve();
      };
      const onErr = () => {
        cleanup();
        reject(new Error('Could not decode this video format. Try MP4 (H.264) or WEBM.'));
      };
      const cleanup = () => {
        video.removeEventListener('loadedmetadata', onLoaded);
        video.removeEventListener('error', onErr);
      };
      video.addEventListener('loadedmetadata', onLoaded);
      video.addEventListener('error', onErr);
      video.load();
    });

    const srcW = Math.max(1, video.videoWidth || 320);
    const srcH = Math.max(1, video.videoHeight || 240);
    const scale = Math.min(1, pass.maxDim / Math.max(srcW, srcH));
    // Ensure even pixel dimensions for codec compatibility
    const outW = Math.max(2, Math.round((srcW * scale) / 2) * 2);
    const outH = Math.max(2, Math.round((srcH * scale) / 2) * 2);

    const rawDuration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : pass.maxDurationSec;
    const effectiveDuration = Math.max(0.5, Math.min(rawDuration, pass.maxDurationSec));

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas video compression is unavailable in this browser.');

    const captureFn = (canvas as HTMLCanvasElement & { captureStream?: (fps?: number) => MediaStream }).captureStream;
    if (typeof captureFn !== 'function') {
      throw new Error('This browser does not support video capture compression. Try Chrome or Edge.');
    }

    videoStream = captureFn.call(canvas, pass.fps);
    const tracks: MediaStreamTrack[] = [...videoStream.getVideoTracks()];

    // Attach silent audio capture pipeline if supported in this browser
    let hasAudioTrack = false;
    const AudioCtx = getAudioContextConstructor();
    if (AudioCtx && pass.audioBitsPerSecond > 0) {
      try {
        audioCtx = new AudioCtx();
        if (audioCtx.state === 'suspended') {
          await audioCtx.resume().catch(() => {});
        }
        audioSource = audioCtx.createMediaElementSource(video);
        audioDest = audioCtx.createMediaStreamDestination();
        audioSource.connect(audioDest);
        const audioTracks = audioDest.stream.getAudioTracks();
        if (audioTracks.length > 0) {
          tracks.push(...audioTracks);
          hasAudioTrack = true;
        }
      } catch {
        // Fallback to video-only capture if audio routing fails
        video.muted = true;
        hasAudioTrack = false;
        if (audioCtx) {
          await audioCtx.close().catch(() => {});
          audioCtx = null;
        }
        audioSource = null;
        audioDest = null;
      }
    } else {
      video.muted = true;
    }

    combinedStream = new MediaStream(tracks);

    const createRecorder = (stream: MediaStream, preferAudio: boolean): MediaRecorder => {
      const candidateMimes = [
        mimeType,
        pickSupportedVideoMime(preferAudio),
        pickSupportedVideoMime(false),
        '',
      ].filter((m, idx, arr) => arr.indexOf(m) === idx);

      let lastErr: unknown = null;
      for (const candidate of candidateMimes) {
        const opts: MediaRecorderOptions = {
          videoBitsPerSecond: pass.videoBitsPerSecond,
        };
        if (preferAudio && pass.audioBitsPerSecond > 0) {
          opts.audioBitsPerSecond = pass.audioBitsPerSecond;
        }
        if (candidate) opts.mimeType = candidate;
        try {
          return new MediaRecorder(stream, opts);
        } catch (err) {
          lastErr = err;
        }
      }
      throw lastErr instanceof Error ? lastErr : new Error('MediaRecorder could not start for this video.');
    };

    const recorder = createRecorder(combinedStream, hasAudioTrack);
    const chunks: BlobPart[] = [];

    const donePromise = new Promise<Blob>((resolve, reject) => {
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onerror = () => reject(new Error('Video compression failed during recording.'));
      recorder.onstop = () => {
        const rawMime = recorder.mimeType || mimeType || 'video/webm';
        const finalType = rawMime.split(';')[0] || 'video/webm';
        resolve(new Blob(chunks, { type: finalType }));
      };
    });

    video.currentTime = 0;
    await new Promise<void>((resolve) => {
      const onSeeked = () => {
        video.removeEventListener('seeked', onSeeked);
        resolve();
      };
      video.addEventListener('seeked', onSeeked);
      window.setTimeout(resolve, 250);
    });

    ctx.drawImage(video, 0, 0, outW, outH);
    recorder.start(100);
    onProgress(5, `Compressing… pass ${passIndex + 1}/${totalPasses}`);

    try {
      await video.play();
    } catch {
      // Retry muted only if browser strictly blocks unmuted programmatic playback
      video.muted = true;
      await video.play().catch(() => {
        throw new Error('Browser blocked video playback for compression. Please click Upload Video again.');
      });
    }

    let stopped = false;
    const stopRecording = () => {
      if (stopped) return;
      stopped = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (timerId !== null) window.clearTimeout(timerId);
      try {
        video.pause();
      } catch {
        // ignore
      }
      if (recorder.state !== 'inactive') {
        recorder.stop();
      }
    };

    const drawTick = () => {
      if (stopped) return;
      ctx.drawImage(video, 0, 0, outW, outH);
      const ratio = Math.min(1, video.currentTime / effectiveDuration);
      const pct = Math.min(96, Math.max(5, Math.round(ratio * 100)));
      onProgress(pct, `Compressing… ${pct}% (pass ${passIndex + 1}/${totalPasses})`);
      if (video.ended || video.currentTime >= effectiveDuration) {
        stopRecording();
        return;
      }
      rafId = window.requestAnimationFrame(drawTick);
    };

    rafId = window.requestAnimationFrame(drawTick);
    // Safety hard timeout so recording always finishes
    timerId = window.setTimeout(stopRecording, Math.ceil(effectiveDuration * 1000) + 1500);

    const blob = await donePromise;
    onProgress(98, `Finishing… pass ${passIndex + 1}/${totalPasses}`);
    return blob;
  } finally {
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    if (timerId !== null) window.clearTimeout(timerId);
    if (combinedStream) {
      combinedStream.getTracks().forEach((t) => t.stop());
    }
    if (videoStream) {
      videoStream.getTracks().forEach((t) => t.stop());
    }
    if (audioDest) {
      audioDest.stream.getTracks().forEach((t) => t.stop());
    }
    if (audioSource) {
      try {
        audioSource.disconnect();
      } catch {
        // ignore
      }
    }
    if (audioCtx) {
      void audioCtx.close().catch(() => {});
    }
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
}

async function compressVideoToBase64(
  file: File,
  maxBase64Chars: number,
  onProgress: (percent: number, label: string) => void
): Promise<{ dataUrl: string; originalBytes: number; compressedBytes: number }> {
  if (!file.type.startsWith('video/')) {
    throw new Error(`Invalid video file type "${file.type || 'unknown'}". Select MP4, WEBM, or MOV.`);
  }
  if (file.size > MAX_INPUT_VIDEO_BYTES) {
    throw new Error(
      `Video file is ${formatSize(file.size)}. Please choose a video up to 15 MB.`
    );
  }

  const maxRawBytes = Math.floor((maxBase64Chars * 0.72));
  // If already small enough for Firestore, encode directly
  if (file.size <= maxRawBytes) {
    onProgress(70, 'Preparing video…');
    const dataUrl = await readFileAsDataUrl(file);
    if (dataUrl.length <= maxBase64Chars) {
      onProgress(100, 'Ready');
      return { dataUrl, originalBytes: file.size, compressedBytes: file.size };
    }
  }

  const mimeType = pickSupportedVideoMime(true);
  if (!mimeType && typeof MediaRecorder === 'undefined') {
    throw new Error(
      'Automatic video compression is not supported in this browser. Please use Chrome, Edge, or Firefox.'
    );
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    // Adaptive bitrate target based on allowed Firestore budget, reserving room for audio track
    const budgetBits = Math.max(120_000, maxRawBytes * 8);
    const passes: CompressionPass[] = [
      {
        maxDim: 360,
        fps: 20,
        maxDurationSec: 8,
        audioBitsPerSecond: 32_000,
        videoBitsPerSecond: Math.max(80_000, Math.min(340_000, Math.round(budgetBits / 8.5) - 32_000)),
      },
      {
        maxDim: 280,
        fps: 15,
        maxDurationSec: 6,
        audioBitsPerSecond: 24_000,
        videoBitsPerSecond: Math.max(64_000, Math.min(210_000, Math.round(budgetBits / 6.5) - 24_000)),
      },
      {
        maxDim: 220,
        fps: 12,
        maxDurationSec: 5,
        audioBitsPerSecond: 24_000,
        videoBitsPerSecond: Math.max(50_000, Math.min(130_000, Math.round(budgetBits / 5.5) - 24_000)),
      },
      {
        maxDim: 180,
        fps: 10,
        maxDurationSec: 4,
        audioBitsPerSecond: 20_000,
        videoBitsPerSecond: Math.max(40_000, Math.min(85_000, Math.round(budgetBits / 4.5) - 20_000)),
      },
    ];

    let bestBlob: Blob | null = null;
    for (let i = 0; i < passes.length; i++) {
      const blob = await runVideoCompressionPass(
        objectUrl,
        mimeType,
        passes[i],
        i,
        passes.length,
        onProgress
      );
      if (!bestBlob || blob.size < bestBlob.size) {
        bestBlob = blob;
      }
      if (blob.size > 0 && blob.size <= maxRawBytes) {
        const dataUrl = await blobToDataUrl(blob);
        if (dataUrl.length <= maxBase64Chars) {
          onProgress(100, `Compressed ${formatSize(file.size)} → ${formatSize(blob.size)}`);
          return { dataUrl, originalBytes: file.size, compressedBytes: blob.size };
        }
      }
    }

    if (bestBlob && bestBlob.size > 0) {
      const dataUrl = await blobToDataUrl(bestBlob);
      if (dataUrl.length <= maxBase64Chars) {
        onProgress(100, `Compressed ${formatSize(file.size)} → ${formatSize(bestBlob.size)}`);
        return { dataUrl, originalBytes: file.size, compressedBytes: bestBlob.size };
      }
      throw new Error(
        `Even after 4 compression passes, video is ${formatSize(bestBlob.size)} (base64 ${Math.round(dataUrl.length / 1024)} KB, limit ${Math.round(maxBase64Chars / 1024)} KB). Try trimming to 3–5 seconds.`
      );
    }

    throw new Error('Could not compress this video. Try a shorter MP4 or WEBM clip.');
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function GiftsView({
  gifts,
  globalSearch,
  onCreateGift,
  onUpdateGift,
  onDeleteGift,
}: GiftsViewProps) {
  const thumbInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);
  const fullscreenVideoRef = useRef<HTMLVideoElement | null>(null);

  const [editingGift, setEditingGift] = useState<GiftRecord | null>(null);
  const [giftName, setGiftName] = useState('');
  const [coinPrice, setCoinPrice] = useState('100');
  const [thumbnailData, setThumbnailData] = useState('');
  const [videoData, setVideoData] = useState('');

  const [busyThumb, setBusyThumb] = useState(false);
  const [busyVideo, setBusyVideo] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoStatus, setVideoStatus] = useState('');
  const [videoCompressionNote, setVideoCompressionNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [testingSave, setTestingSave] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [successText, setSuccessText] = useState('');
  const [playingGiftId, setPlayingGiftId] = useState<string | null>(null);
  const [fullscreenGift, setFullscreenGift] = useState<GiftRecord | null>(null);

  useEffect(() => {
    if (!fullscreenGift) return;
    const videoEl = fullscreenVideoRef.current;
    if (videoEl) {
      videoEl.muted = false;
      videoEl.volume = 1;
      videoEl.currentTime = 0;
      void videoEl.play().catch(() => {
        // Browser will allow playback after the user gesture inside controls
      });
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenGift(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreenGift]);

  const visibleGifts = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return gifts;
    return gifts.filter((g) => g.name.toLowerCase().includes(q));
  }, [gifts, globalSearch]);

  const clearForm = (keepSuccess = false) => {
    setEditingGift(null);
    setGiftName('');
    setCoinPrice('100');
    setThumbnailData('');
    setVideoData('');
    setVideoProgress(0);
    setVideoStatus('');
    setVideoCompressionNote('');
    setErrorText('');
    if (!keepSuccess) setSuccessText('');
    if (thumbInputRef.current) thumbInputRef.current.value = '';
    if (videoInputRef.current) videoInputRef.current.value = '';
  };

  const handlePickThumbnail = async (file: File | undefined) => {
    if (!file) return;
    setErrorText('');
    setSuccessText('');
    setBusyThumb(true);
    try {
      const compressed = await compressThumbnailToBase64(file);
      if (compressed.length + videoData.length > MAX_COMBINED_MEDIA_CHARS) {
        throw new Error(
          `Thumbnail + video combined size exceeds Firestore's safe document limit. Remove or shrink the video first.`
        );
      }
      setThumbnailData(compressed);
    } catch (err) {
      setErrorText(formatExactError(err));
    } finally {
      setBusyThumb(false);
      if (thumbInputRef.current) thumbInputRef.current.value = '';
    }
  };

  const handlePickVideo = async (file: File | undefined) => {
    if (!file) return;
    setErrorText('');
    setSuccessText('');
    setVideoCompressionNote('');
    setBusyVideo(true);
    setVideoProgress(2);
    setVideoStatus(`Compressing ${formatSize(file.size)} video…`);
    try {
      const remainingBudget = Math.min(
        MAX_VIDEO_CHARS,
        Math.max(200_000, MAX_COMBINED_MEDIA_CHARS - thumbnailData.length)
      );
      const result = await compressVideoToBase64(file, remainingBudget, (pct, label) => {
        setVideoProgress(pct);
        setVideoStatus(label);
      });
      setVideoData(result.dataUrl);
      if (result.compressedBytes < result.originalBytes) {
        setVideoCompressionNote(
          `Compressed ${formatSize(result.originalBytes)} → ${formatSize(result.compressedBytes)} (base64: ${approxKbFromBase64(result.dataUrl)} KB)`
        );
      } else {
        setVideoCompressionNote(
          `Ready: ${formatSize(result.originalBytes)} (base64: ${approxKbFromBase64(result.dataUrl)} KB)`
        );
      }
    } catch (err) {
      setVideoProgress(0);
      setVideoStatus('');
      setErrorText(formatExactError(err));
    } finally {
      setBusyVideo(false);
      if (videoInputRef.current) videoInputRef.current.value = '';
    }
  };

  const handleStartEdit = (gift: GiftRecord) => {
    setEditingGift(gift);
    setGiftName(gift.name);
    setCoinPrice(String(gift.coinPrice));
    setThumbnailData(gift.imageUrl || '');
    setVideoData(gift.videoUrl || '');
    setErrorText('');
    setSuccessText('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveGift = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');
    setSuccessText('');

    const cleanName = giftName.trim();
    const numericPrice = Math.floor(Number(coinPrice));

    if (!cleanName) {
      setErrorText('Gift name is required.');
      return;
    }
    if (cleanName.length > 40) {
      setErrorText('Gift name must be 40 characters or fewer.');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice < 1 || numericPrice > 10_000_000) {
      setErrorText('Coin price must be a whole number between 1 and 10,000,000.');
      return;
    }
    if (thumbnailData.length + videoData.length > MAX_COMBINED_MEDIA_CHARS) {
      setErrorText(
        `Combined media size (${((thumbnailData.length + videoData.length) / 1024).toFixed(0)} KB) exceeds safe Firestore limit (820 KB).`
      );
      return;
    }

    setSaving(true);
    try {
      const category: GiftCategory = editingGift?.category || 'Special';
      const active = editingGift ? editingGift.active : true;
      const artworkKey: GiftArtworkKey = thumbnailData
        ? 'custom'
        : editingGift && editingGift.artworkKey !== 'custom'
        ? editingGift.artworkKey
        : 'rose';

      const payload: Omit<GiftRecord, 'id' | 'createdAt' | 'updatedAt'> = {
        name: cleanName,
        category,
        coinPrice: numericPrice,
        active,
        imageUrl: thumbnailData,
        videoUrl: videoData,
        artworkKey,
      };

      if (editingGift) {
        await onUpdateGift(editingGift.id, payload);
        setSuccessText(`Gift updated — "${cleanName}" saved to Firestore.`);
      } else {
        await onCreateGift(payload);
        setSuccessText(`Gift added — "${cleanName}" saved to Firestore.`);
      }
      clearForm(true);
    } catch (err) {
      setErrorText(formatExactError(err));
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (gift: GiftRecord, nextActive: boolean) => {
    setErrorText('');
    try {
      await onUpdateGift(gift.id, { active: nextActive });
    } catch (err) {
      setErrorText(formatExactError(err));
    }
  };

  const handleTestAddGift = async () => {
    setErrorText('');
    setSuccessText('');
    setTestingSave(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 96;
      canvas.height = 96;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const g = ctx.createLinearGradient(0, 0, 96, 96);
        g.addColorStop(0, '#ec4899');
        g.addColorStop(1, '#6d28d9');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 96, 96);
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(48, 48, 24, 0, Math.PI * 2);
        ctx.fill();
      }
      const thumb = canvas.toDataURL('image/jpeg', 0.7);
      const testPayload: Omit<GiftRecord, 'id' | 'createdAt' | 'updatedAt'> = {
        name: `Test Gift ${Math.floor(10 + Math.random() * 89)}`,
        category: 'Special',
        coinPrice: 100,
        active: true,
        imageUrl: thumb,
        videoUrl: '',
        artworkKey: 'custom',
      };
      await onCreateGift(testPayload);
      setSuccessText(`Gift added — "${testPayload.name}" saved to Firestore.`);
    } catch (err) {
      setErrorText(formatExactError(err));
    } finally {
      setTestingSave(false);
    }
  };

  const handleDelete = async (gift: GiftRecord) => {
    setErrorText('');
    setSuccessText('');
    try {
      await onDeleteGift(gift.id);
      if (editingGift?.id === gift.id) clearForm(false);
      setSuccessText(`Gift deleted — "${gift.name}" removed from Firestore.`);
    } catch (err) {
      setErrorText(formatExactError(err));
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Simple Add / Edit Gift Form */}
      <form
        onSubmit={(e) => void handleSaveGift(e)}
        className="nexo-card rounded-2xl p-6 space-y-5"
        noValidate
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold font-display text-white">
              {editingGift ? `Edit Gift: ${editingGift.name}` : 'Add New Gift'}
            </h2>
            <p className="text-xs text-purple-200/65 mt-0.5">
              Saved directly in Firestore <span className="font-mono text-pink-300">gifts</span> collection — no Firebase Storage.
            </p>
          </div>
          {editingGift && (
            <button
              type="button"
              onClick={() => clearForm(false)}
              className="h-8 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-purple-100 cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        {/* Inputs: Gift Name & Coin Price */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="simple-gift-name" className="block text-xs font-medium text-purple-200/85 mb-1.5">
              Gift Name
            </label>
            <input
              id="simple-gift-name"
              type="text"
              maxLength={40}
              value={giftName}
              onChange={(e) => setGiftName(e.target.value)}
              placeholder="e.g. Golden Crown"
              className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white placeholder:text-purple-200/35 focus:border-pink-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="simple-gift-coins" className="block text-xs font-medium text-purple-200/85 mb-1.5">
              Coin Price
            </label>
            <input
              id="simple-gift-coins"
              type="number"
              min={1}
              max={10000000}
              value={coinPrice}
              onChange={(e) => setCoinPrice(e.target.value)}
              placeholder="100"
              className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-amber-300 font-mono placeholder:text-purple-200/35 focus:border-pink-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Upload Buttons: Thumbnail & Small Video */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Thumbnail Upload */}
          <div className="rounded-xl border border-purple-400/25 bg-white/[0.03] p-4 flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-purple-400/30 bg-[#120627] shrink-0">
              <GiftArtwork
                name={giftName || 'Thumbnail'}
                artworkKey={thumbnailData ? 'custom' : 'rose'}
                imageUrl={thumbnailData}
              />
              {thumbnailData && (
                <button
                  type="button"
                  onClick={() => setThumbnailData('')}
                  aria-label="Remove thumbnail"
                  className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-black/80 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <input
                ref={thumbInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                className="hidden"
                onChange={(e) => void handlePickThumbnail(e.target.files?.[0])}
              />
              <button
                type="button"
                onClick={() => thumbInputRef.current?.click()}
                disabled={busyThumb || saving}
                className="h-9 px-3.5 inline-flex items-center gap-2 rounded-lg bg-pink-500/20 hover:bg-pink-500/30 border border-pink-400/40 text-xs font-semibold text-pink-100 cursor-pointer disabled:opacity-50"
              >
                <ImagePlus className="w-4 h-4 text-pink-300" />
                {busyThumb ? 'Compressing…' : 'Upload Thumbnail'}
              </button>
              <p className="text-[11px] text-purple-200/60 mt-1.5 truncate">
                {thumbnailData
                  ? `Compressed base64: ${approxKbFromBase64(thumbnailData)} KB`
                  : 'PNG / JPG / WEBP (auto-compressed)'}
              </p>
            </div>
          </div>

          {/* Video Upload (Auto-compresses 4-5 MB+ videos in browser) */}
          <div className="rounded-xl border border-purple-400/25 bg-white/[0.03] p-4 space-y-3">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-purple-400/30 bg-[#120627] shrink-0 flex items-center justify-center">
                {videoData ? (
                  <>
                    <video
                      src={videoData}
                      muted
                      loop
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setVideoData('');
                        setVideoProgress(0);
                        setVideoStatus('');
                        setVideoCompressionNote('');
                      }}
                      aria-label="Remove video"
                      className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-black/80 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </>
                ) : (
                  <Video className="w-6 h-6 text-purple-300/60" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime"
                  className="hidden"
                  onChange={(e) => void handlePickVideo(e.target.files?.[0])}
                />
                <button
                  type="button"
                  onClick={() => videoInputRef.current?.click()}
                  disabled={busyVideo || saving}
                  className="h-9 px-3.5 inline-flex items-center gap-2 rounded-lg bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/40 text-xs font-semibold text-violet-100 cursor-pointer disabled:opacity-50"
                >
                  <Video className="w-4 h-4 text-violet-300" />
                  {busyVideo ? `Compressing… ${videoProgress}%` : 'Upload Video'}
                </button>
                <p className="text-[11px] text-purple-200/60 mt-1.5 truncate">
                  {busyVideo
                    ? videoStatus || `Compressing… ${videoProgress}%`
                    : videoCompressionNote
                    ? videoCompressionNote
                    : videoData
                    ? `Base64 video: ${approxKbFromBase64(videoData)} KB`
                    : 'MP4 / WEBM / MOV (4–5 MB+ auto-compressed)'}
                </p>
              </div>
            </div>

            {busyVideo && (
              <div className="space-y-1">
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-500 transition-all duration-150"
                    style={{ width: `${Math.max(4, Math.min(100, videoProgress))}%` }}
                  />
                </div>
                <p className="text-[10px] text-purple-200/65 flex items-center justify-between">
                  <span>Optimizing for Firestore…</span>
                  <span className="font-mono text-pink-300">{videoProgress}%</span>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Exact Error Text Banner */}
        {errorText && (
          <div
            role="alert"
            className="rounded-xl bg-rose-500/15 border border-rose-400/50 px-4 py-3 text-rose-100 flex items-start justify-between gap-3"
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-rose-200">Save failed — exact error:</p>
                <p className="font-mono text-[11px] leading-relaxed break-all mt-0.5 text-rose-100">
                  {errorText}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setErrorText('')}
              aria-label="Dismiss error"
              className="text-rose-300 hover:text-white cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Success Message Banner */}
        {successText && (
          <div
            role="status"
            className="rounded-xl bg-emerald-500/15 border border-emerald-400/50 px-4 py-3 text-emerald-100 flex items-start justify-between gap-3"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-xs font-medium">{successText}</span>
            </div>
            <button
              type="button"
              onClick={() => setSuccessText('')}
              aria-label="Dismiss success"
              className="text-emerald-300 hover:text-white cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Primary Save Gift Action */}
        <div className="flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => void handleTestAddGift()}
            disabled={testingSave || saving || busyThumb || busyVideo}
            className="h-10 px-4 inline-flex items-center gap-2 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-purple-400/30 text-xs font-semibold text-purple-100 cursor-pointer disabled:opacity-50"
          >
            <FlaskConical className="w-4 h-4 text-pink-300" />
            {testingSave ? 'Testing…' : 'Test Add Gift'}
          </button>
          <button
            type="submit"
            disabled={saving || testingSave || busyThumb || busyVideo}
            className="h-10 px-6 nexo-btn-primary inline-flex items-center gap-2 rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving…' : editingGift ? 'Update Gift' : 'Save Gift'}
          </button>
        </div>
      </form>

      {/* Saved Gifts List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold font-display text-white flex items-center gap-2">
            <Gift className="w-4 h-4 text-pink-400" />
            Saved Gifts ({visibleGifts.length})
          </h3>
        </div>

        {visibleGifts.length === 0 ? (
          <div className="nexo-card rounded-2xl p-10 text-center text-sm text-purple-200/65">
            No gifts saved yet. Enter a name, coin price, optional thumbnail or small video above, then click Save Gift.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleGifts.map((gift) => {
              const hasVideo = Boolean(gift.videoUrl);
              const isPlaying = playingGiftId === gift.id && hasVideo;

              return (
                <article key={gift.id} className="nexo-card rounded-2xl overflow-hidden flex flex-col">
                  <div className="relative aspect-[4/3] w-full bg-[#120627] overflow-hidden">
                    {isPlaying ? (
                      <video
                        src={gift.videoUrl}
                        autoPlay
                        muted={false}
                        controls
                        playsInline
                        onLoadedMetadata={(e) => {
                          e.currentTarget.muted = false;
                          e.currentTarget.volume = 1;
                        }}
                        onPlay={(e) => {
                          e.currentTarget.muted = false;
                          e.currentTarget.volume = 1;
                        }}
                        onEnded={() => setPlayingGiftId(null)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <GiftArtwork
                        name={gift.name}
                        artworkKey={gift.artworkKey}
                        imageUrl={gift.imageUrl}
                      />
                    )}

                    {hasVideo && (
                      <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPlayingGiftId(isPlaying ? null : gift.id)}
                          className="h-7 px-2.5 rounded-lg bg-black/75 hover:bg-pink-600/90 border border-white/20 text-[11px] font-medium text-white inline-flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          {isPlaying ? (
                            <>
                              <Square className="w-3 h-3" />
                              Stop
                            </>
                          ) : (
                            <>
                              <Play className="w-3 h-3" />
                              Play Video
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPlayingGiftId(null);
                            setFullscreenGift(gift);
                          }}
                          aria-label={`Full screen ${gift.name}`}
                          title="Preview full screen"
                          className="h-7 w-7 rounded-lg bg-black/75 hover:bg-violet-600/90 border border-white/20 text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="text-base font-semibold font-display text-white truncate">
                          {gift.name}
                        </h4>
                        <p className="text-xs font-mono text-amber-300 mt-0.5 tabular-nums">
                          {gift.coinPrice.toLocaleString()} Coins
                        </p>
                      </div>
                      <ToggleSwitch
                        checked={gift.active}
                        onChange={(next) => void handleToggleActive(gift, next)}
                        label={`Toggle ${gift.name}`}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(gift)}
                        className="h-9 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-purple-400/25 text-xs font-medium text-white cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDelete(gift)}
                        className="h-9 inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-xs font-medium text-rose-200 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Full Screen Gift Video Preview Overlay */}
      {fullscreenGift && fullscreenGift.videoUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${fullscreenGift.name} full screen preview`}
          onClick={() => setFullscreenGift(null)}
        >
          <button
            type="button"
            onClick={() => setFullscreenGift(null)}
            aria-label="Close full screen preview"
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-pink-600 border border-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="relative max-w-full max-h-full flex flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
            <video
              ref={fullscreenVideoRef}
              src={fullscreenGift.videoUrl}
              autoPlay
              muted={false}
              controls
              playsInline
              onLoadedMetadata={(e) => {
                e.currentTarget.muted = false;
                e.currentTarget.volume = 1;
              }}
              onPlay={(e) => {
                e.currentTarget.muted = false;
                e.currentTarget.volume = 1;
              }}
              onEnded={() => setFullscreenGift(null)}
              className="max-w-[96vw] max-h-[84vh] rounded-2xl border border-pink-400/35 shadow-2xl bg-black"
            />
            <div className="text-center">
              <p className="text-sm font-semibold text-white">{fullscreenGift.name}</p>
              <p className="text-xs font-mono text-amber-300">{fullscreenGift.coinPrice.toLocaleString()} Coins</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
