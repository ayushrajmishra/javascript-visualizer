import { Layers } from 'lucide-react'
import ExecutionContext from './ExecutionContext'

export default function CallStack({ stack }) {
    // Determine the active context (usually the top of the stack)
    const activeContextIndex = stack.length - 1

    return (
        <div className="call-stack-panel">
            <div className="call-stack-header">
                <Layers size={14} />
                Call Stack & Execution Contexts
            </div>

            <div className="call-stack-container">
                {stack.length === 0 ? (
                    <div className="empty-stack">Stack is empty</div>
                ) : (
                    stack.map((context, index) => (
                        <ExecutionContext
                            key={`${context.id}-${index}`}
                            context={context}
                            isActive={index === activeContextIndex}
                        />
                    )).reverse() // Reverse to show top of stack at the top visually
                )}
            </div>
        </div>
    )
}
