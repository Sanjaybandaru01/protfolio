export default function Media({
  src,
  alt,
  className = '',
  imgClassName = 'object-center',
  loading = 'lazy',
  children,
}) {
  return (
    <div className={`relative overflow-hidden bg-panel ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="light grain absolute inset-0" role="img" aria-label={alt} />
      )}
      {children}
    </div>
  );
}
