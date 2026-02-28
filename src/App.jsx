import { useState } from 'react'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import HoistingVisualizer from './pages/HoistingVisualizer'
import ClosuresVisualizer from './pages/ClosuresVisualizer'
import CallStackVisualizer from './pages/CallStackVisualizer'
import EventLoopVisualizer from './pages/EventLoopVisualizer'
import PrototypeVisualizer from './pages/PrototypeVisualizer'

function App() {
    const [currentPage, setCurrentPage] = useState('home')
    const [selectedConcept, setSelectedConcept] = useState(null)

    const navigateTo = (page, concept = null) => {
        setCurrentPage(page)
        setSelectedConcept(concept)

        if (page !== 'home') {
            // 100ms delay to allow React time to render the new component first
            setTimeout(() => {
                window.scrollTo({
                    top: 70, // Scroll past the Navbar (64px) a little bit to focus on the code
                    behavior: 'smooth'
                })
            }, 100)
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    return (
        <div className="app" id="app-root">
            <Navbar currentPage={currentPage} navigateTo={navigateTo} />
            {currentPage === 'home' && (
                <HomePage navigateTo={navigateTo} />
            )}
            {currentPage === 'hoisting' && (
                <HoistingVisualizer navigateTo={navigateTo} />
            )}
            {currentPage === 'closures' && (
                <ClosuresVisualizer navigateTo={navigateTo} />
            )}
            {currentPage === 'callstack' && (
                <CallStackVisualizer navigateTo={navigateTo} />
            )}
            {currentPage === 'event-loop' && (
                <EventLoopVisualizer navigateTo={navigateTo} />
            )}
            {currentPage === 'prototypes' && (
                <PrototypeVisualizer navigateTo={navigateTo} />
            )}
        </div>
    )
}

export default App
