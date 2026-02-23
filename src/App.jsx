import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Donate from './pages/Donate'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donate" element={<Donate />} />
      </Routes>
    </HashRouter>
  )
}

export default App
