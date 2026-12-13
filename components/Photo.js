// 시공 사진. 사진이 없으면 우드 질감의 빈 자리를 보여 줍니다.
export default function Photo({ img, alt, sizes = '100vw', priority = false, ratio = '4 / 3', className = '' }) {
  if (!img) {
    return <div className={`photo photo-empty ${className}`} style={{ aspectRatio: ratio }} aria-hidden="true"><span>사진 준비 중</span></div>;
  }
  return (
    <div className={`photo ${className}`} style={{ aspectRatio: ratio }}>
      <img
        src={img.src}
        srcSet={img.srcSet || undefined}
        sizes={img.srcSet ? sizes : undefined}
        width={img.width}
        height={img.height}
        alt={alt || ''}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </div>
  );
}
