import { Link } from 'react-router-dom'
import { publicUrl } from '../../utils/publicUrl'

interface LogoProps {
  className?: string
  height?: number
  to?: string
  variant?: 'full' | 'brand'
}

export default function Logo({
  className = '',
  height = 36,
  to = '/',
  variant = 'brand',
}: LogoProps) {
  const textSize = Math.max(11, Math.round(height * 0.38))

  const content =
    variant === 'full' ? (
      <img
        src={publicUrl('logo.png')}
        alt="ZeroTraceSec"
        className={`shrink-0 object-contain ${className}`}
        style={{ height, width: 'auto' }}
      />
    ) : (
      <div className={`inline-flex items-center gap-2.5 ${className}`}>
        <div
          className="relative shrink-0 overflow-hidden"
          style={{ width: height, height: height * 0.82 }}
          aria-hidden
        >
          <img
            src={publicUrl('logo.png')}
            alt=""
            className="absolute top-0 left-1/2 max-w-none -translate-x-1/2"
            style={{ width: height * 1.28, height: 'auto' }}
          />
        </div>

        <span
          className="font-semibold uppercase leading-none tracking-[0.06em]"
          style={{ fontSize: textSize }}
        >
          <span className="text-text-primary">ZERO</span>
          <span className="text-accent-primary">TRACE</span>
          <span className="text-text-primary">SEC</span>
        </span>
      </div>
    )

  if (to) {
    return (
      <Link to={to} className="inline-flex shrink-0 items-center" aria-label="ZeroTraceSec">
        {content}
      </Link>
    )
  }

  return content
}
