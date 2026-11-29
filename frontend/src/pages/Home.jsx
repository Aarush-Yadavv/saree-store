import toast from 'react-hot-toast'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import SectionHeading from '../components/common/SectionHeading'
import Skeleton from '../components/common/Skeleton'

const swatches = [
  { name: 'Ivory', className: 'bg-ivory' },
  { name: 'Cream', className: 'bg-cream' },
  { name: 'Maroon', className: 'bg-maroon' },
  { name: 'Rose', className: 'bg-rose' },
  { name: 'Gold', className: 'bg-gold' },
  { name: 'Ink', className: 'bg-ink' },
]

export default function Home() {
  return (
    <>
      {/* Hero placeholder */}
      <section className="bg-cream/60">
        <Container className="grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20">
          <div className="text-center lg:text-left">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
              The Festive Edit
            </p>
            <h1 className="mt-4 text-5xl leading-tight text-maroon sm:text-6xl lg:text-7xl">
              Sarees that tell a story
            </h1>
            <p className="mx-auto mt-6 max-w-md text-muted lg:mx-0">
              Handpicked silks, cottons and bridal weaves, delivered across India.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Button to="/shop" size="lg">
                Shop Now
              </Button>
              <Button to="/shop?sort=newest" variant="outline" size="lg">
                New Arrivals
              </Button>
            </div>
          </div>

          <div className="flex aspect-[4/5] items-center justify-center rounded-3xl border border-gold-light bg-cream text-sm text-muted">
            Hero image goes here
          </div>
        </Container>
      </section>

      {/* Design system preview (temporary) */}
      <section className="pt-20">
        <Container>
          <SectionHeading
            eyebrow="Design System"
            title="Palette, buttons and loaders"
            subtitle="Temporary preview page. It will be replaced by the real homepage."
          />

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {swatches.map((swatch) => (
              <div key={swatch.name} className="text-center">
                <div className={`h-20 rounded-2xl border border-gold-light ${swatch.className}`} />
                <p className="mt-2 text-sm text-muted">{swatch.name}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Button>Primary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="outline" onClick={() => toast.success('Added to cart')}>
              Test toast
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n}>
                <Skeleton className="aspect-[3/4] w-full" />
                <Skeleton className="mt-3 h-4 w-3/4" />
                <Skeleton className="mt-2 h-4 w-1/3" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}