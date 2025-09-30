import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import Book from './pages/book.jsx'
import Team from './pages/team.jsx'
import Contact from './pages/contact.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/book" element={<Book />} />
      <Route path="/team" element={<Team />}/>
      <Route path="/contact" element={<Contact />}/>
    </Routes>
  </BrowserRouter>
)
