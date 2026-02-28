import { Code2, BookOpen, Zap } from 'lucide-react'

export default function Navbar({ currentPage, navigateTo }) {
    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <div className="navbar-brand" onClick={() => navigateTo('home')}>
                    <div className="navbar-logo">JS</div>
                    <span>JS Visualizer</span>
                </div>

                <ul className="navbar-nav">
                    <li>
                        <button
                            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                            onClick={() => navigateTo('home')}
                        >
                            <BookOpen size={16} />
                            Concepts
                        </button>
                    </li>
                    <li>
                        <button className="nav-link">
                            <Code2 size={16} />
                            Playground
                        </button>
                    </li>
                    <li>
                        <button className="nav-link">
                            <Zap size={16} />
                            Challenges
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    )
}
