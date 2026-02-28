import { Database, AlertTriangle } from 'lucide-react'

export default function MemoryPanel({ memory, stepIndex }) {
    return (
        <div className="memory-model">
            <div className="memory-title">
                <Database size={14} />
                Memory (Global Scope)
            </div>
            <div className="memory-slots">
                {memory.map((slot, i) => (
                    <div
                        key={`${slot.name}-${stepIndex}-${i}`}
                        className={`memory-slot ${slot.highlighted ? 'highlighted' : ''} ${slot.justChanged ? 'just-changed' : ''}`}
                        style={{ animationDelay: `${i * 0.1}s` }}
                    >
                        <div className="slot-name">
                            <span className={`slot-keyword ${slot.keyword}`}>
                                {slot.keyword}
                            </span>
                            {slot.name}
                        </div>
                        <div className="slot-value">
                            {slot.tdz ? (
                                <div className="value-tdz">
                                    <span className="tdz-badge">
                                        <AlertTriangle size={10} />
                                        TDZ
                                    </span>
                                    Temporal Dead Zone — not accessible
                                </div>
                            ) : (
                                <span className={`value-${slot.valueType}`}>
                                    {slot.value}
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
