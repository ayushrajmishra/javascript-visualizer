const eventLoopExamples = [
    {
        id: 'basic-event-loop',
        title: 'Basic Event Loop',
        code: `console.log("1. Start");

setTimeout(() => {
  console.log("3. MacroTask (Timeout)");
}, 0);

Promise.resolve().then(() => {
  console.log("4. MicroTask (Promise)");
});

console.log("2. End");`,
        steps: [
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 1',
                phaseDesc: 'Global console.log',
                highlightLine: 1,
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] }
                ],
                console: [
                    { text: '"1. Start"', type: 'log' }
                ],
                taskQueue: [],
                microtaskQueue: [],
                explanation: {
                    title: '▶ Synchronous Code Execution',
                    text: 'The script starts executing synchronously line by line. First, <code>"1. Start"</code> gets logged to the console.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 3',
                phaseDesc: 'setTimeout() encountered',
                highlightLine: 3,
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] }
                ],
                console: [
                    { text: '"1. Start"', type: 'log' }
                ],
                taskQueue: [],
                microtaskQueue: [],
                explanation: {
                    title: '⏱️ setTimeout API',
                    text: 'The engine encounters <code>setTimeout()</code>. It tells the Browser/Node Web APIs to set up a timer. Since it is 0ms, it finishes immediately, but its callback is NOT run immediately.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 4',
                phaseDesc: 'Task queued',
                highlightLine: 4,
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] }
                ],
                console: [
                    { text: '"1. Start"', type: 'log' }
                ],
                taskQueue: [
                    { name: 'setTimeout Callback' }
                ],
                microtaskQueue: [],
                explanation: {
                    title: '📥 Macrotask Queue',
                    text: 'The timeout finishes and its callback is pushed into the <strong>Task Queue (Macrotask Queue)</strong>. It must wait until the Call Stack is empty and there are no microtasks left.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 7',
                phaseDesc: 'Promise encountered',
                highlightLine: 7,
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] }
                ],
                console: [
                    { text: '"1. Start"', type: 'log' }
                ],
                taskQueue: [
                    { name: 'setTimeout Callback' }
                ],
                microtaskQueue: [],
                explanation: {
                    title: '🤝 Promise',
                    text: 'We create a resolved Promise. Its <code>.then()</code> callback is registered. Because it is a Promise, it gets special VIP treatment.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 8',
                phaseDesc: 'Microtask queued',
                highlightLine: 8,
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] }
                ],
                console: [
                    { text: '"1. Start"', type: 'log' }
                ],
                taskQueue: [
                    { name: 'setTimeout Callback' }
                ],
                microtaskQueue: [
                    { name: 'Promise Task' }
                ],
                explanation: {
                    title: '🚀 Microtask Queue',
                    text: 'The promise callback goes straight into the <strong>Microtask Queue</strong>. This queue has higher priority than the regular Task Queue!'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 11',
                phaseDesc: 'Global console.log',
                highlightLine: 11,
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] }
                ],
                console: [
                    { text: '"1. Start"', type: 'log' },
                    { text: '"2. End"', type: 'log' }
                ],
                taskQueue: [
                    { name: 'setTimeout Callback' }
                ],
                microtaskQueue: [
                    { name: 'Promise Task' }
                ],
                explanation: {
                    title: '▶ Synchronous Code Finishes',
                    text: 'The engine continues its synchronous run and logs <code>"2. End"</code>. The Call Stack is about to be empty.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Event Loop — Microtasks',
                phaseDesc: 'Emptying the Microtask Queue',
                highlightLine: 8,
                callStack: [
                    { id: 'promise-callback', name: 'Promise.then()', isGlobal: false, memory: [] }
                ],
                console: [
                    { text: '"1. Start"', type: 'log' },
                    { text: '"2. End"', type: 'log' },
                    { text: '"4. MicroTask (Promise)"', type: 'log' }
                ],
                taskQueue: [
                    { name: 'setTimeout Callback' }
                ],
                microtaskQueue: [],
                explanation: {
                    title: '🔁 Event Loop Checks Microtasks',
                    text: 'The Call Stack is empty. The Event Loop looks at the <strong>Microtask Queue</strong> first. It finds the Promise callback, pushes it to the stack, and executes it.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Event Loop — Tasks',
                phaseDesc: 'Running the next Macrotask',
                highlightLine: 4,
                callStack: [
                    { id: 'timeout-callback', name: 'setTimeout Callback', isGlobal: false, memory: [] }
                ],
                console: [
                    { text: '"1. Start"', type: 'log' },
                    { text: '"2. End"', type: 'log' },
                    { text: '"4. MicroTask (Promise)"', type: 'log' },
                    { text: '"3. MacroTask (Timeout)"', type: 'log' }
                ],
                taskQueue: [],
                microtaskQueue: [],
                explanation: {
                    title: '🔁 Event Loop Checks Tasks',
                    text: 'The Microtask Queue is empty. Now the Event Loop looks at the <strong>Task Queue</strong>. It takes the <code>setTimeout</code> callback, pushes it to the stack, and runs it.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Complete',
                phaseDesc: 'All queues are empty',
                highlightLine: 11,
                callStack: [],
                console: [
                    { text: '"1. Start"', type: 'log' },
                    { text: '"2. End"', type: 'log' },
                    { text: '"4. MicroTask (Promise)"', type: 'log' },
                    { text: '"3. MacroTask (Timeout)"', type: 'log' }
                ],
                taskQueue: [],
                microtaskQueue: [],
                explanation: {
                    title: '✅ Execution Finished',
                    text: 'Execution is complete. This perfectly illustrates why Promises (Microtasks) run before setTimeouts (Macrotasks).'
                }
            },
        ]
    }
];

export default eventLoopExamples;
