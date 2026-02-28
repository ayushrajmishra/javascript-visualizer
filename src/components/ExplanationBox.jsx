import { Lightbulb } from 'lucide-react'

export default function ExplanationBox({ title, text, stepIndex }) {
    return (
        <div
            className="explanation-box"
            key={`explanation-${stepIndex}`}
            style={{ animation: 'slideIn 0.4s ease both' }}
        >
            <h4>
                <Lightbulb size={14} />
                {title}
            </h4>
            <p dangerouslySetInnerHTML={{ __html: text }} />
        </div>
    )
}
