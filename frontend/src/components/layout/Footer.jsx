import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import Container from '../common/Container'
import { BRAND, CARE_LINKS, NAV_LINKS } from '../../utils/constants'

const linkClass = 'transition-colors hover:text-gold-light'

export default function Footer() {
  const socials = [
    { label: 'Instagram', href: BRAND.instagram },
    { label: 'Facebook', href: BRAND.facebook },
    { label: 'YouTube', href: BRAND.youtube },
  ]

  return (
    <footer className="mt-24 bg-maroon text-ivory/80">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl text-ivory">{BRAND.name}</p>
          <p className="mt-4 text-sm leading-relaxed">{BRAND.tagline}</p>
          <ul className="mt-6 flex gap-5 text-sm">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg text-ivory">Shop</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg text-ivory">Customer Care</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {CARE_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg text-ivory">Get in Touch</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>{BRAND.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="shrink-0 text-gold" />
              <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} className={linkClass}>
                {BRAND.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="shrink-0 text-gold" />
              <a href={`mailto:${BRAND.email}`} className={linkClass}>
                {BRAND.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-ivory/15">
        <Container className="py-6 text-center text-xs text-ivory/60">
          © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
        </Container>
      </div>
    </footer>
  )
}