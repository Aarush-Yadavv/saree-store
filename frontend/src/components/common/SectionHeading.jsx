export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const isCenter = align === 'center'

  return (
    <div className={`max-w-2xl ${isCenter ? 'mx-auto text-center' : 'text-left'} ${className}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl text-maroon sm:text-4xl lg:text-5xl">{title}</h2>
      <div className={`mt-4 h-px w-16 bg-gold ${isCenter ? 'mx-auto' : ''}`} />
      {subtitle && <p className="mt-4 text-muted">{subtitle}</p>}
    </div>
  )
}