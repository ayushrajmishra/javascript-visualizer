import { Layers, GitCommit } from 'lucide-react'

export default function ExecutionContext({ context, isActive }) {
    return (
        <div className={`execution-context ${isActive ? 'active' : ''} ${context.isGlobal ? 'global' : ''}`}>
            <div className="context-header">
                <GitCommit size={14} />
                {context.name}
            </div>
            <div className="context-body">
                <div className="memory-model mini">
                    <div className="memory-title">Local Execution Memory</div>
                    <div className="memory-slots small">
                        {context.memory.length === 0 ? (
                            <div className="empty-memory">Empty (No local variables)</div>
                        ) : (
                            context.memory.map((slot, i) => (
                                <div
                                    key={`${slot.name}-${i}`}
                                    className={`memory-slot small ${slot.highlighted ? 'highlighted' : ''} ${slot.justChanged ? 'just-changed' : ''}`}
                                >
                                    <div className="slot-name">
                                        <span className={`slot-keyword ${slot.keyword}`}>{slot.keyword}</span>
                                        {slot.name}
                                    </div>
                                    <div className="slot-value">
                                        <span className={`value-${slot.valueType}`}>{slot.value}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* If the context has captured variables (closure scope) */}
                {context.closureScope && context.closureScope.length > 0 && (
                    <div className="memory-model mini closure-scope">
                        <div className="memory-title closure">
                            <Layers size={12} />
                            Closure Scope
                        </div>
                        <div className="memory-slots small">
                            {context.closureScope.map((slot, i) => (
                                <div key={`closure-${slot.name}-${i}`} className="memory-slot small">
                                    <div className="slot-name">
                                        <span className={`slot-keyword ${slot.keyword}`}>{slot.keyword}</span>
                                        {slot.name}
                                    </div>
                                    <div className="slot-value">
                                        <span className={`value-${slot.valueType}`}>{slot.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
