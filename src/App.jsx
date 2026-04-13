import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AnimatedBackground } from './components/AnimatedBackground'
import { HomePage } from './pages/HomePage'
import { PricingPage } from './pages/PricingPage'
import { DownloadPage } from './pages/DownloadPage'

function App() {
  return (
    <>
      <AnimatedBackground />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/download" element={<DownloadPage />} />
        </Routes>
      </Layout>
    </>
  )
}

export default App