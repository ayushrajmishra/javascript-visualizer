import React from 'react';
import { ListTodo } from 'lucide-react';

export default function TaskQueue({ queue }) {
    return (
        <div className="queue-panel">
            <div className="queue-header">
                <ListTodo size={14} />
                Task Queue (Macro)
            </div>
            <div className="queue-container">
                {queue && queue.length > 0 ? (
                    queue.map((task, idx) => (
                        <div key={idx} className="queue-item task">
                            {task.name}
                        </div>
                    ))
                ) : (
                    <div className="empty-queue">Empty</div>
                )}
            </div>
        </div>
    );
}
