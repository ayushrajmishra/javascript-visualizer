import { Database } from 'lucide-react'

export default function PrototypeGraph({ objects }) {
    if (!objects || objects.length === 0) {
        return (
            <div className="call-stack-container" style={{ minHeight: '200px' }}>
                <div className="empty-stack">No objects in memory yet</div>
            </div>
        )
    }

    return (
        <div className="prototype-graph-container" style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '16px', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', minHeight: '200px' }}>
            <div className="call-stack-header" style={{ marginBottom: 0 }}>
                <Database size={16} />
                Object Memory & Prototype Chain
            </div>
            {objects.map((obj) => (
                <div
                    key={obj.id}
                    className={`proto-node ${obj.highlighted ? 'active' : ''}`}
                    style={{
                        background: 'var(--bg-secondary)',
                        border: `1px solid ${obj.highlighted ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                        borderRadius: 'var(--radius-sm)',
                        padding: '12px',
                        transition: 'all 0.3s ease',
                        boxShadow: obj.highlighted ? '0 0 16px rgba(99, 102, 241, 0.15)' : 'none'
                    }}
                >
                    <div className="proto-node-header" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '4px' }}>
                        {obj.name} <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 'normal' }}>({obj.type})</span>
                    </div>

                    <div className="proto-node-body" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {obj.properties.map((prop, i) => (
                            <div
                                key={i}
                                className="proto-prop"
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    fontSize: '0.85rem',
                                    fontFamily: 'var(--font-mono)',
                                    background: prop.highlighted ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                                    padding: '2px 4px',
                                    borderRadius: '4px'
                                }}
                            >
                                <span style={{ color: 'var(--text-secondary)' }}>{prop.key}:</span>
                                <span style={{ color: prop.value === 'ƒ' ? 'var(--function-color)' : 'var(--const-color)' }}>{prop.value}</span>
                            </div>
                        ))}
                    </div>

                    <div className="proto-link" style={{ marginTop: '10px', paddingTop: '8px', borderTop: '1px dashed var(--border-color)', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--info)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ color: 'var(--text-muted)' }}>[[Prototype]]:</span>
                        <span style={{ color: 'var(--accent-primary)', cursor: 'pointer', textDecoration: 'underline' }}>{obj.protoId}</span>
                        {obj.protoId !== 'null' && <span>🔗</span>}
                    </div>
                </div>
            ))}
        </div>
    )
}
