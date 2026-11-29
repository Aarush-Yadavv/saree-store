import Container from '../components/common/Container'
import Button from '../components/common/Button'

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Error 404</p>
      <h1 className="mt-4 text-5xl text-maroon sm:text-6xl">This page has wandered off</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">
        The page you're looking for doesn't exist or has moved. Let's get you back to the
        collection.
      </p>
      <Button to="/" size="lg" className="mt-8">
        Back to Home
      </Button>
    </Container>
  )
}