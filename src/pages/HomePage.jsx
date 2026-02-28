import { ArrowRight, Play, Sparkles } from 'lucide-react'

const concepts = [
    {
        id: 'hoisting',
        title: 'Hoisting',
        description: 'Visualize how JavaScript moves declarations to the top before execution. See var, let, const & function hoisting in action.',
        icon: '🔝',
        iconBg: 'rgba(249, 115, 22, 0.12)',
        level: 'beginner',
        available: true,
    },
    {
        id: 'callstack',
        title: 'Call Stack',
        description: 'Visualize how JavaScript manages function calls with the Execution Context stack.',
        icon: '📚',
        iconBg: 'rgba(236, 72, 153, 0.12)',
        level: 'beginner',
        available: true,
    },
    {
        id: 'closures',
        title: 'Closures',
        description: 'Understand how functions remember their lexical scope even after they have finished executing.',
        icon: '🔒',
        iconBg: 'rgba(139, 92, 246, 0.12)',
        level: 'intermediate',
        available: true,
    },
    {
        id: 'event-loop',
        title: 'Event Loop',
        description: 'Watch the call stack, task queue, and microtask queue work together in real-time.',
        icon: '🔄',
        iconBg: 'rgba(59, 130, 246, 0.12)',
        level: 'intermediate',
        available: true,
    },
    {
        id: 'prototypes',
        title: 'Prototype Chain',
        description: 'Trace the prototype chain and see how JavaScript resolves property lookups.',
        icon: '🔗',
        iconBg: 'rgba(52, 211, 153, 0.12)',
        level: 'advanced',
        available: true,
    },
    {
        id: 'scope',
        title: 'Scope & Scope Chain',
        description: 'See how JavaScript resolves variables through nested scopes and the scope chain.',
        icon: '🎯',
        iconBg: 'rgba(251, 191, 36, 0.12)',
        level: 'beginner',
        available: false,
    },
    {
        id: 'this-keyword',
        title: 'The "this" Keyword',
        description: 'Visualize how "this" changes based on how a function is called — regular, method, arrow, and more.',
        icon: '👆',
        iconBg: 'rgba(248, 113, 113, 0.12)',
        level: 'intermediate',
        available: false,
    },
]

export default function HomePage({ navigateTo }) {
    return (
        <>
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-badge">
                    <span className="pulse"></span>
                    Interactive Learning Platform
                </div>
                <h1>
                    Learn JavaScript by{' '}
                    <span className="gradient-text">Seeing It</span>
                </h1>
                <p>
                    Stop guessing how JavaScript works under the hood. Watch code execute
                    step-by-step with beautiful visualizations of memory, scope, and more.
                </p>
                <div className="hero-actions">
                    <button
                        className="btn btn-primary"
                        onClick={() => navigateTo('hoisting')}
                    >
                        <Play size={18} />
                        Start with Hoisting
                    </button>
                    <button className="btn btn-secondary">
                        <Sparkles size={18} />
                        Explore All Concepts
                    </button>
                </div>
            </section>

            {/* Concepts Grid */}
            <section className="concepts-section">
                <div className="section-header">
                    <div>
                        <h2>Concept Library</h2>
                        <span className="subtitle">Choose a concept to visualize</span>
                    </div>
                </div>

                <div className="concepts-grid">
                    {concepts.map((concept, index) => (
                        <div
                            key={concept.id}
                            className={`concept-card ${!concept.available ? 'coming-soon' : ''}`}
                            onClick={() => concept.available && navigateTo(concept.id)}
                            style={{ animationDelay: `${index * 0.08}s`, animation: 'fadeInUp 0.5s ease both' }}
                        >
                            <div
                                className="concept-card-icon"
                                style={{ background: concept.iconBg }}
                            >
                                {concept.icon}
                            </div>
                            <h3>{concept.title}</h3>
                            <p>{concept.description}</p>
                            <div className="concept-card-footer">
                                <span className={`concept-tag ${concept.level}`}>
                                    {concept.level}
                                </span>
                                {concept.available ? (
                                    <div className="concept-card-arrow">
                                        <ArrowRight size={16} />
                                    </div>
                                ) : (
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                        Coming Soon
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}
