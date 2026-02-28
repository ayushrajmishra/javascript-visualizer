import React from 'react';
import { Zap } from 'lucide-react';

export default function MicrotaskQueue({ queue }) {
    return (
        <div className="queue-panel">
            <div className="queue-header">
                <Zap size={14} className="icon-warning" />
                Microtask Queue
            </div>
            <div className="queue-container">
                {queue && queue.length > 0 ? (
                    queue.map((task, idx) => (
                        <div key={idx} className="queue-item microtask">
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
