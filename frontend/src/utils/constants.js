export const BRAND = {
  name: 'Fusion Sarees',
  tagline: 'Handpicked sarees, woven with tradition',
  phone: '+91 00000 00000',
  email: 'hello@example.com',
  address: 'Your shop address, City, State, PIN',
  instagram: '#',
  facebook: '#',
  youtube: '#',
}

export const ANNOUNCEMENTS = [
  'Free shipping on orders above ₹2,999',
  'Festive collection is now live',
]

// Temporary. In Phase 4 these will come from the Django categories API.
export const NAV_LINKS = [
  { label: 'New Arrivals', to: '/shop?sort=newest' },
  { label: 'Silk', to: '/shop?category=silk' },
  { label: 'Cotton', to: '/shop?category=cotton' },
  { label: 'Banarasi', to: '/shop?category=banarasi' },
  { label: 'Bridal', to: '/shop?category=bridal' },
  { label: 'Sale', to: '/shop?sale=true' },
]

export const CARE_LINKS = [
  { label: 'Track Your Order', to: '/account/orders' },
  { label: 'Shipping Policy', to: '/shipping-policy' },
  { label: 'Returns & Refunds', to: '/return-policy' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
]