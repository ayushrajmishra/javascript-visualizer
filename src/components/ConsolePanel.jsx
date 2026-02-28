import { Terminal } from 'lucide-react'

export default function ConsolePanel({ lines, stepIndex }) {
    return (
        <div className="console-output">
            <div className="console-title">
                <Terminal size={14} />
                Console Output
            </div>
            <div className="console-lines">
                {lines.length === 0 ? (
                    <div style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.8rem' }}>
                        No output yet...
                    </div>
                ) : (
                    lines.map((line, i) => (
                        <div
                            key={`${stepIndex}-${i}`}
                            className={`console-line ${line.type}`}
                            style={{ animationDelay: `${i * 0.05}s` }}
                        >
                            <span className="prefix">{'>'}</span>
                            <span>{line.text}</span>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
