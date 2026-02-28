const callStackExamples = [
    {
        id: 'basic-call-stack',
        title: 'Basic Call Stack',
        code: `function first() {
  console.log("Inside first()");
}

function second() {
  console.log("Inside second() before first()");
  first();
  console.log("Inside second() after first()");
}

console.log("Global: calling second()");
second();
console.log("Global: done.");`,
        steps: [
            {
                phase: 'creation',
                phaseLabel: 'Global Creation Phase',
                phaseDesc: 'Setting up the Global Execution Context',
                highlightLine: 1,
                memory: [
                    { name: 'first', keyword: 'function', value: 'ƒ first()', valueType: 'function', highlighted: true },
                    { name: 'second', keyword: 'function', value: 'ƒ second()', valueType: 'function', highlighted: true }
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] }
                ],
                console: [],
                explanation: {
                    title: '🌐 Global Context Setup',
                    text: 'The engine creates the Global Execution Context and hoists <code>first</code> and <code>second</code> functions.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Global Execution — Line 11',
                phaseDesc: 'Global console log',
                highlightLine: 11,
                memory: [
                    { name: 'first', keyword: 'function', value: 'ƒ first()', valueType: 'function', highlighted: false },
                    { name: 'second', keyword: 'function', value: 'ƒ second()', valueType: 'function', highlighted: false }
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] }
                ],
                console: [
                    { text: '"Global: calling second()"', type: 'log' }
                ],
                explanation: {
                    title: '▶ Execution starts',
                    text: 'The code execution starts line by line. First we log to the console.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 12',
                phaseDesc: 'Calling second()',
                highlightLine: 12,
                memory: [
                    { name: 'first', keyword: 'function', value: 'ƒ first()', valueType: 'function', highlighted: false },
                    { name: 'second', keyword: 'function', value: 'ƒ second()', valueType: 'function', highlighted: false }
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    { id: 'second-1', name: 'second()', isGlobal: false, memory: [] }
                ],
                console: [
                    { text: '"Global: calling second()"', type: 'log' }
                ],
                explanation: {
                    title: '📥 Pushing second() to the Stack',
                    text: 'We call <code>second()</code>. A NEW Execution Context is created and pushed onto the Call Stack on top of the Global Context.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Context — Line 6',
                phaseDesc: 'Inside second()',
                highlightLine: 6,
                memory: [
                    { name: 'first', keyword: 'function', value: 'ƒ first()', valueType: 'function', highlighted: false },
                    { name: 'second', keyword: 'function', value: 'ƒ second()', valueType: 'function', highlighted: false }
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    { id: 'second-1', name: 'second()', isGlobal: false, memory: [] }
                ],
                console: [
                    { text: '"Global: calling second()"', type: 'log' },
                    { text: '"Inside second() before first()"', type: 'log' }
                ],
                explanation: {
                    title: '▶ Executing inside second()',
                    text: 'Inside <code>second()</code>, the execution runs synchronously, logging a message before the next function call.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 7',
                phaseDesc: 'Calling first()',
                highlightLine: 7,
                memory: [
                    { name: 'first', keyword: 'function', value: 'ƒ first()', valueType: 'function', highlighted: false },
                    { name: 'second', keyword: 'function', value: 'ƒ second()', valueType: 'function', highlighted: false }
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    { id: 'second-1', name: 'second()', isGlobal: false, memory: [] },
                    { id: 'first-1', name: 'first()', isGlobal: false, memory: [] }
                ],
                console: [
                    { text: '"Global: calling second()"', type: 'log' },
                    { text: '"Inside second() before first()"', type: 'log' }
                ],
                explanation: {
                    title: '📥 Pushing first() to the Stack',
                    text: 'Inside <code>second()</code>, we call <code>first()</code>. JavaScript halts execution of <code>second()</code> and pushes a NEW context for <code>first()</code> to the top of the stack.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Context — Line 2',
                phaseDesc: 'Inside first()',
                highlightLine: 2,
                memory: [
                    { name: 'first', keyword: 'function', value: 'ƒ first()', valueType: 'function', highlighted: false },
                    { name: 'second', keyword: 'function', value: 'ƒ second()', valueType: 'function', highlighted: false }
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    { id: 'second-1', name: 'second()', isGlobal: false, memory: [] },
                    { id: 'first-1', name: 'first()', isGlobal: false, memory: [] }
                ],
                console: [
                    { text: '"Global: calling second()"', type: 'log' },
                    { text: '"Inside second() before first()"', type: 'log' },
                    { text: '"Inside first()"', type: 'log' }
                ],
                explanation: {
                    title: '▶ Executing inside first()',
                    text: 'Now <code>first()</code> executes and logs to the console.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Context — Line 3 (completed)',
                phaseDesc: 'first() finishes',
                highlightLine: 3,
                memory: [
                    { name: 'first', keyword: 'function', value: 'ƒ first()', valueType: 'function', highlighted: false },
                    { name: 'second', keyword: 'function', value: 'ƒ second()', valueType: 'function', highlighted: false }
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    { id: 'second-1', name: 'second()', isGlobal: false, memory: [] }
                ],
                console: [
                    { text: '"Global: calling second()"', type: 'log' },
                    { text: '"Inside second() before first()"', type: 'log' },
                    { text: '"Inside first()"', type: 'log' }
                ],
                explanation: {
                    title: '📤 Popping first() off the Stack',
                    text: '<code>first()</code> is complete. It implicitly returns undefined and is POPPED off the stack. Control returns to the previous context: <code>second()</code>.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Context — Line 8',
                phaseDesc: 'Resuming inside second()',
                highlightLine: 8,
                memory: [
                    { name: 'first', keyword: 'function', value: 'ƒ first()', valueType: 'function', highlighted: false },
                    { name: 'second', keyword: 'function', value: 'ƒ second()', valueType: 'function', highlighted: false }
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    { id: 'second-1', name: 'second()', isGlobal: false, memory: [] }
                ],
                console: [
                    { text: '"Global: calling second()"', type: 'log' },
                    { text: '"Inside second() before first()"', type: 'log' },
                    { text: '"Inside first()"', type: 'log' },
                    { text: '"Inside second() after first()"', type: 'log' }
                ],
                explanation: {
                    title: '▶ Resuming execution in second()',
                    text: 'Execution in <code>second()</code> resumes from where it left off, running perfectly synchronously.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Context — Line 9 (completed)',
                phaseDesc: 'second() finishes',
                highlightLine: 9,
                memory: [
                    { name: 'first', keyword: 'function', value: 'ƒ first()', valueType: 'function', highlighted: false },
                    { name: 'second', keyword: 'function', value: 'ƒ second()', valueType: 'function', highlighted: false }
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] }
                ],
                console: [
                    { text: '"Global: calling second()"', type: 'log' },
                    { text: '"Inside second() before first()"', type: 'log' },
                    { text: '"Inside first()"', type: 'log' },
                    { text: '"Inside second() after first()"', type: 'log' }
                ],
                explanation: {
                    title: '📤 Popping second() off the Stack',
                    text: '<code>second()</code> is complete and is POPPED off the Call Stack. We are back in the Global Execution Context.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Global Execution — Line 13',
                phaseDesc: 'Global console log complete',
                highlightLine: 13,
                memory: [
                    { name: 'first', keyword: 'function', value: 'ƒ first()', valueType: 'function', highlighted: false },
                    { name: 'second', keyword: 'function', value: 'ƒ second()', valueType: 'function', highlighted: false }
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] }
                ],
                console: [
                    { text: '"Global: calling second()"', type: 'log' },
                    { text: '"Inside second() before first()"', type: 'log' },
                    { text: '"Inside first()"', type: 'log' },
                    { text: '"Inside second() after first()"', type: 'log' },
                    { text: '"Global: done."', type: 'log' }
                ],
                explanation: {
                    title: '✅ Call Stack Process Explained',
                    text: 'The script reaches the end, logs the final message, and the sequence correctly followed LIFO (Last In, First Out) rules without blocking the thread!'
                }
            }
        ]
    }
];

export default callStackExamples;
