import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Header } from './Components/Header'
import { AboutPage } from './Pages/AboutPage'
import { HomePage } from './Pages/HomePage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-dvh">
        <Header />
        <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <footer className="border-t border-teal-900/10 py-6 text-center text-sm text-slate-500">
          Görevlerim · Web Geliştirme JS Projesi
        </footer>
      </div>
    </BrowserRouter>
  )
}
