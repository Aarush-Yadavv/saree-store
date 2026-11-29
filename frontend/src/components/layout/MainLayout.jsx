import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import AnnouncementBar from './AnnouncementBar'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from '../common/ScrollToTop'

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#2B2321',
            color: '#FBF7F0',
            borderRadius: '9999px',
            fontSize: '14px',
          },
        }}
      />
    </div>
  )
}