import React, { useMemo, useRef, useState } from 'react';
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
  Gift,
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
const MAX_VIDEO_FILE_BYTES = 500 * 1024; // 500 KB raw -> ~667 KB base64
const MAX_VIDEO_CHARS = 700_000;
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

async function encodeSmallVideoToBase64(file: File): Promise<string> {
  if (!file.type.startsWith('video/')) {
    throw new Error(`Invalid video file type "${file.type || 'unknown'}". Select MP4, WEBM, or MOV.`);
  }
  if (file.size > MAX_VIDEO_FILE_BYTES) {
    throw new Error(
      `Video file is ${(file.size / 1024).toFixed(0)} KB. Maximum allowed size for Firestore storage is 500 KB.`
    );
  }
  const dataUrl = await readFileAsDataUrl(file);
  if (dataUrl.length > MAX_VIDEO_CHARS) {
    throw new Error(
      `Encoded video is ${(dataUrl.length / 1024).toFixed(0)} KB base64 (limit: 700 KB). Please use a smaller clip.`
    );
  }
  return dataUrl;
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

  const [editingGift, setEditingGift] = useState<GiftRecord | null>(null);
  const [giftName, setGiftName] = useState('');
  const [coinPrice, setCoinPrice] = useState('100');
  const [thumbnailData, setThumbnailData] = useState('');
  const [videoData, setVideoData] = useState('');

  const [busyThumb, setBusyThumb] = useState(false);
  const [busyVideo, setBusyVideo] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [successText, setSuccessText] = useState('');
  const [playingGiftId, setPlayingGiftId] = useState<string | null>(null);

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
    setBusyVideo(true);
    try {
      const encoded = await encodeSmallVideoToBase64(file);
      if (thumbnailData.length + encoded.length > MAX_COMBINED_MEDIA_CHARS) {
        throw new Error(
          `Thumbnail + video combined size (${((thumbnailData.length + encoded.length) / 1024).toFixed(0)} KB) exceeds safe Firestore limit (820 KB). Use a smaller video.`
        );
      }
      setVideoData(encoded);
    } catch (err) {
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

          {/* Video Upload (Small file only) */}
          <div className="rounded-xl border border-purple-400/25 bg-white/[0.03] p-4 flex items-center gap-4">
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
                    onClick={() => setVideoData('')}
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
                {busyVideo ? 'Reading…' : 'Upload Video'}
              </button>
              <p className="text-[11px] text-purple-200/60 mt-1.5 truncate">
                {videoData
                  ? `Base64 video: ${approxKbFromBase64(videoData)} KB`
                  : 'Small MP4 / WEBM only (max 500 KB)'}
              </p>
            </div>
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
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving || busyThumb || busyVideo}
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
                        loop
                        controls
                        playsInline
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
                      <button
                        type="button"
                        onClick={() => setPlayingGiftId(isPlaying ? null : gift.id)}
                        className="absolute bottom-2.5 right-2.5 h-7 px-2.5 rounded-lg bg-black/75 hover:bg-pink-600/90 border border-white/20 text-[11px] font-medium text-white inline-flex items-center gap-1 cursor-pointer transition-colors"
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
    </div>
  );
}
