export default function PhaseIndicator({ phase, label, description }) {
    return (
        <div className="phase-indicator">
            <div className={`phase-dot ${phase}`}></div>
            <div>
                <div className="phase-label">{label}</div>
                <div className="phase-desc">{description}</div>
            </div>
        </div>
    )
}
