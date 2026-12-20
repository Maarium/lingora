import Logo from './components/common/Logo'
import Container from './components/ui/Container'
import Button from './components/ui/Button'
import SectionHeading from './components/ui/SectionHeading'

function App() {
  return (
    <main className="flex min-h-screen items-center bg-ivory">
      <Container className="py-20 text-center">
        <Logo />

        <div className="mx-auto mt-16 max-w-2xl">
          <SectionHeading
            eyebrow="The art of fine living"
            title="Timeless Craft. Inspired Living."
            description="Thoughtfully designed furniture, exceptional materials and enduring craftsmanship."
          />

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button disabled>Explore Collections</Button>
            <Button variant="secondary" disabled>
              Discover Lingora
            </Button>
          </div>
        </div>

        <p className="mt-16 text-xs tracking-widest text-muted">
          COLLECTIONS COMING SOON
        </p>
      </Container>
    </main>
  )
}

export default App
