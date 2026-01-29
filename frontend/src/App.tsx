import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Home from './pages/Home'
import DiseasePrediction from './pages/DiseasePrediction'
import DrugRecommendation from './pages/DrugRecommendation'
import HeartDisease from './pages/HeartDisease'
import Medibot from './pages/Medibot'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-dark-bg text-light-text flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/disease-prediction" element={<DiseasePrediction />} />
            <Route path="/drug-recommendation" element={<DrugRecommendation />} />
            <Route path="/heart-disease" element={<HeartDisease />} />
            <Route path="/medibot" element={<Medibot />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
