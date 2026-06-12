import { Outlet, useLocation, useMatch } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Navbar } from './Navbar'
import { AuroraBackground } from '@/components/ui/AuroraBackground'
import { AstraTutor } from '@/components/ai/AstraTutor'
import { pageTransition } from '@/lib/motion'

export function AppLayout() {
  const location = useLocation()
  const isHome = useMatch({ path: '/', end: true })

  return (
    <div className="min-h-screen flex flex-col">
      {!isHome && <AuroraBackground />}
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          variants={pageTransition}
          initial="initial"
          animate="animate"
          exit="exit"
          className="flex-1"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <AstraTutor />
      <footer className="border-t border-white/5 py-6 text-center text-sm text-[#5F5B6E]">
        DSASTRA — Make DSA easy, visual, and enjoyable
      </footer>
    </div>
  )
}
