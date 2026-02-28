/**
 * Closures Examples Data
 * Includes Call Stack visualization!
 */

const closureExamples = [
    {
        id: 'basic-closure',
        title: 'Basic Closure',
        code: `function createCounter() {
  let count = 0;
  
  return function increment() {
    count++;
    console.log("Count is now:", count);
  };
}

const myCounter = createCounter();
myCounter();
myCounter();`,
        steps: [
            {
                phase: 'creation',
                phaseLabel: 'Global Creation Phase',
                phaseDesc: 'Setting up the Global Execution Context',
                highlightLine: 1,
                memory: [
                    { name: 'createCounter', keyword: 'function', value: 'ƒ createCounter()', valueType: 'function', highlighted: true },
                    { name: 'myCounter', keyword: 'const', value: null, valueType: 'tdz', highlighted: true, tdz: true },
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] }
                ],
                console: [],
                explanation: {
                    title: '🌐 Global Context Setup',
                    text: 'The engine creates the Global Execution Context and hoists <code>createCounter</code> and <code>myCounter</code> (into TDZ).'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 10',
                phaseDesc: 'Calling createCounter()',
                highlightLine: 10,
                memory: [
                    { name: 'createCounter', keyword: 'function', value: 'ƒ createCounter()', valueType: 'function', highlighted: false },
                    { name: 'myCounter', keyword: 'const', value: null, valueType: 'tdz', highlighted: false, tdz: true },
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    { id: 'createCounter-1', name: 'createCounter()', isGlobal: false, memory: [] }
                ],
                console: [],
                explanation: {
                    title: '📥 Pushing to Call Stack',
                    text: 'We call <code>createCounter()</code>. A NEW Execution Context is created and pushed onto the Call Stack.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Context — Line 2',
                phaseDesc: 'Inside createCounter()',
                highlightLine: 2,
                memory: [
                    { name: 'createCounter', keyword: 'function', value: 'ƒ createCounter()', valueType: 'function', highlighted: false },
                    { name: 'myCounter', keyword: 'const', value: null, valueType: 'tdz', highlighted: false, tdz: true },
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    {
                        id: 'createCounter-1', name: 'createCounter()', isGlobal: false, memory: [
                            { name: 'count', keyword: 'let', value: '0', valueType: 'number', highlighted: true, justChanged: true }
                        ]
                    }
                ],
                console: [],
                explanation: {
                    title: '🧠 Local Memory Allocation',
                    text: 'Inside <code>createCounter</code>, we create a local variable <code>count = 0</code>.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Context — Line 4',
                phaseDesc: 'Returning the inner function',
                highlightLine: 4,
                memory: [
                    { name: 'createCounter', keyword: 'function', value: 'ƒ createCounter()', valueType: 'function', highlighted: false },
                    { name: 'myCounter', keyword: 'const', value: null, valueType: 'tdz', highlighted: false, tdz: true },
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    {
                        id: 'createCounter-1', name: 'createCounter()', isGlobal: false, memory: [
                            { name: 'count', keyword: 'let', value: '0', valueType: 'number', highlighted: false }
                        ]
                    }
                ],
                console: [],
                explanation: {
                    title: '🔙 Returning a Function',
                    text: 'We are returning the <code>increment</code> function definition itself. Notice we are NOT calling it yet.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Global Execution — Line 10 (completed)',
                phaseDesc: 'Context popped off the stack',
                highlightLine: 10,
                memory: [
                    { name: 'createCounter', keyword: 'function', value: 'ƒ createCounter()', valueType: 'function', highlighted: false },
                    { name: 'myCounter', keyword: 'const', value: 'ƒ increment()', valueType: 'function', highlighted: true, justChanged: true },
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] }
                    // createCounter-1 is popped!
                ],
                console: [],
                explanation: {
                    title: '📤 Popping the Stack & The Closure is Born!',
                    text: '<code>createCounter</code> finishes. It is <strong>POPPED</strong> off the Call Stack and its local memory is destroyed... <strong>BUT</strong> because we returned <code>increment</code>, the engine attaches a "backpack" (closure) of data to it, saving the <code>count</code> variable so it doesn\'t get deleted!'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 11',
                phaseDesc: 'Calling the returned function',
                highlightLine: 11,
                memory: [
                    { name: 'createCounter', keyword: 'function', value: 'ƒ createCounter()', valueType: 'function', highlighted: false },
                    { name: 'myCounter', keyword: 'const', value: 'ƒ increment()', valueType: 'function', highlighted: false },
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    {
                        id: 'increment-1', name: 'myCounter()', isGlobal: false, memory: [], closureScope: [
                            { name: 'count', keyword: 'let', value: '0', valueType: 'number', highlighted: false }
                        ]
                    }
                ],
                console: [],
                explanation: {
                    title: '📥 Pushing increment to Stack',
                    text: 'We now call <code>myCounter()</code>. A new Execution Context starts. Notice it brought its <strong>Closure Scope</strong> with it, containing <code>count: 0</code>!'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Context — Line 5',
                phaseDesc: 'Incrementing the closure variable',
                highlightLine: 5,
                memory: [
                    { name: 'createCounter', keyword: 'function', value: 'ƒ createCounter()', valueType: 'function', highlighted: false },
                    { name: 'myCounter', keyword: 'const', value: 'ƒ increment()', valueType: 'function', highlighted: false },
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    {
                        id: 'increment-1', name: 'myCounter()', isGlobal: false, memory: [], closureScope: [
                            { name: 'count', keyword: 'let', value: '1', valueType: 'number', highlighted: true, justChanged: true }
                        ]
                    }
                ],
                console: [],
                explanation: {
                    title: '📝 Updating the Closure Variable',
                    text: 'When we do <code>count++</code>, JavaScript looks in local memory -> empty. So it looks in the <strong>Closure Scope</strong> -> finds it! It updates the closure variable from 0 to 1.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Context — Line 6',
                phaseDesc: 'Logging the updated value',
                highlightLine: 6,
                memory: [
                    { name: 'createCounter', keyword: 'function', value: 'ƒ createCounter()', valueType: 'function', highlighted: false },
                    { name: 'myCounter', keyword: 'const', value: 'ƒ increment()', valueType: 'function', highlighted: false },
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    {
                        id: 'increment-1', name: 'myCounter()', isGlobal: false, memory: [], closureScope: [
                            { name: 'count', keyword: 'let', value: '1', valueType: 'number', highlighted: false }
                        ]
                    }
                ],
                console: [
                    { text: '"Count is now: 1"', type: 'log' }
                ],
                explanation: {
                    title: '📤 Console Log',
                    text: 'We log the value found in the closure scope.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Global Execution — Line 11 (completed)',
                phaseDesc: 'Function finishes, local memory destroyed',
                highlightLine: 11,
                memory: [
                    { name: 'createCounter', keyword: 'function', value: 'ƒ createCounter()', valueType: 'function', highlighted: false },
                    { name: 'myCounter', keyword: 'const', value: 'ƒ increment()', valueType: 'function', highlighted: false },
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] }
                    // increment-1 popped!
                ],
                console: [
                    { text: '"Count is now: 1"', type: 'log' }
                ],
                explanation: {
                    title: '📤 Popping Stack',
                    text: 'The function finishes and is popped off the stack. However, since the closure variable is attached to <code>myCounter</code> in the global scope, the data persists.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 12',
                phaseDesc: 'Calling the function again',
                highlightLine: 12,
                memory: [
                    { name: 'createCounter', keyword: 'function', value: 'ƒ createCounter()', valueType: 'function', highlighted: false },
                    { name: 'myCounter', keyword: 'const', value: 'ƒ increment()', valueType: 'function', highlighted: false },
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    {
                        id: 'increment-2', name: 'myCounter()', isGlobal: false, memory: [], closureScope: [
                            { name: 'count', keyword: 'let', value: '1', valueType: 'number', highlighted: false } // Note the state!
                        ]
                    }
                ],
                console: [
                    { text: '"Count is now: 1"', type: 'log' }
                ],
                explanation: {
                    title: '📥 Calling it Again',
                    text: 'We call <code>myCounter()</code> a second time. A brand new execution context is created, and it brings its closure scope along with it. Notice <code>count</code> is STILL 1 from the last execution!'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Context — Line 5',
                phaseDesc: 'Incrementing the persistant state',
                highlightLine: 5,
                memory: [
                    { name: 'createCounter', keyword: 'function', value: 'ƒ createCounter()', valueType: 'function', highlighted: false },
                    { name: 'myCounter', keyword: 'const', value: 'ƒ increment()', valueType: 'function', highlighted: false },
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    {
                        id: 'increment-2', name: 'myCounter()', isGlobal: false, memory: [], closureScope: [
                            { name: 'count', keyword: 'let', value: '2', valueType: 'number', highlighted: true, justChanged: true }
                        ]
                    }
                ],
                console: [
                    { text: '"Count is now: 1"', type: 'log' }
                ],
                explanation: {
                    title: '📝 Updating Persistant State',
                    text: 'The closure acts like a private state mechanism for this specific function. The count increases to 2.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Context — Line 6',
                phaseDesc: 'Final log',
                highlightLine: 6,
                memory: [
                    { name: 'createCounter', keyword: 'function', value: 'ƒ createCounter()', valueType: 'function', highlighted: false },
                    { name: 'myCounter', keyword: 'const', value: 'ƒ increment()', valueType: 'function', highlighted: false },
                ],
                callStack: [
                    { id: 'global', name: 'Global Execution Context', isGlobal: true, memory: [] },
                    {
                        id: 'increment-2', name: 'myCounter()', isGlobal: false, memory: [], closureScope: [
                            { name: 'count', keyword: 'let', value: '2', valueType: 'number', highlighted: false }
                        ]
                    }
                ],
                console: [
                    { text: '"Count is now: 1"', type: 'log' },
                    { text: '"Count is now: 2"', type: 'log' }
                ],
                explanation: {
                    title: '✅ Closures Explained',
                    text: 'And that is a closure! A function returning a function that "remembers" the variables from the scope where it was originally defined, even after that execution context has been destroyed.'
                }
            },
        ]
    }
];

export default closureExamples;
