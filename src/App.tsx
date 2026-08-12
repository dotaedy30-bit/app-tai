import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ToastProvider } from './components/ToastProvider'
import { AppShell } from './layouts/AppShell'
import { About } from './pages/About'
import { Appointments } from './pages/Appointments'
import { Booking } from './pages/Booking'
import { Contact } from './pages/Contact'
import { Favorites } from './pages/Favorites'
import { Home } from './pages/Home'
import { Location } from './pages/Location'
import { More } from './pages/More'
import { NotFound } from './pages/NotFound'
import { Privacy } from './pages/Privacy'
import { ProfilePage } from './pages/Profile'
import { ServiceDetail } from './pages/ServiceDetail'
import { Services } from './pages/Services'
import { Splash } from './pages/Splash'
import { Terms } from './pages/Terms'

export default function App() {
  const [splashDone, setSplashDone] = useState(false)

  return (
    <ToastProvider>
      {!splashDone && <Splash onDone={() => setSplashDone(true)} />}
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/book" element={<Booking />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/more" element={<More />} />
            <Route path="/more/contato" element={<Contact />} />
            <Route path="/more/localizacao" element={<Location />} />
            <Route path="/more/sobre" element={<About />} />
            <Route path="/more/privacidade" element={<Privacy />} />
            <Route path="/more/termos" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  )
}