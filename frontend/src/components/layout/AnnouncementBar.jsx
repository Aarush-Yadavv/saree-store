import { ANNOUNCEMENTS } from '../../utils/constants'

export default function AnnouncementBar() {
  return (
    <div className="bg-maroon text-ivory">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 py-2 text-center text-xs tracking-wide sm:text-sm">
        {ANNOUNCEMENTS.map((text, index) => (
          <p
            key={text}
            className={index > 0 ? 'hidden md:block md:border-l md:border-gold/60 md:pl-6' : ''}
          >
            {text}
          </p>
        ))}
      </div>
    </div>
  )
}