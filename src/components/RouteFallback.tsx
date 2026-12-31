import Container from '@/layouts/Container'

export const RouteFallback = () => (
  <Container className="flex-grow min-h-[60vh] py-32 flex items-center justify-center">
    <p
      role="status"
      aria-live="polite"
      className="font-mono text-xs uppercase tracking-widest text-text-secondary"
    >
      Loading...
    </p>
  </Container>
)

export default RouteFallback
