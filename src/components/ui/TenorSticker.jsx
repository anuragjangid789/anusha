export function TenorSticker({ postId, gifUrl, alt = 'Cute sticker' }) {
  if (gifUrl) {
    return (
      <div className="w-[114px] h-[114px] rounded-2xl overflow-hidden bg-[#FFF9FB] border border-white/80 shrink-0 pointer-events-none flex items-center justify-center">
        <img
          src={gifUrl}
          alt={alt}
          loading="lazy"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  if (!postId) return null;

  return (
    <div className="w-[114px] h-[114px] rounded-2xl overflow-hidden bg-white border border-white/90 shrink-0 pointer-events-none relative">
      <iframe
        title={alt}
        src={`https://tenor.com/embed/${postId}`}
        className="w-full h-full border-0 pointer-events-none"
        loading="lazy"
        scrolling="no"
      />
    </div>
  );
}
