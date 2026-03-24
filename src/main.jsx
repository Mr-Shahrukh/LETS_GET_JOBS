import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Navbar from './Componets/Navbar.jsx'
import JobCard from './Componets/JobCard.jsx'
import './css/App.css'
import Footer from './Componets/Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Navbar />
    <JobCard />
    <Footer />
  </StrictMode>,
)
