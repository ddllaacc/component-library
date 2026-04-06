import { Button } from './components/primitives.jsx'
import { tokens } from './components/tokens.jsx'

export default function App() {
  return (
    <div style={{ padding: 40 }}>
      <h1 style={{ fontFamily: "'Sofia Pro', 'Poppins', -apple-system, sans-serif", marginBottom: 20 }}>
        Component Library — Smoke Test
      </h1>
      <p style={{ marginBottom: 20, color: '#555' }}>
        If you see a styled button below, the wiring works.
      </p>
      <Button label="Add to Cart" variation="primary" />
    </div>
  )
}
