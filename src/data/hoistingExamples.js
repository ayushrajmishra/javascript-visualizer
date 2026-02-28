/**
 * Hoisting Examples Data
 * Each example contains:
 *  - code: the JS code to display
 *  - steps: array of execution steps for the visualizer
 *    Each step has:
 *      - phase: 'creation' | 'execution'
 *      - highlightLine: line number to highlight in the editor (1-indexed)
 *      - memory: current state of memory { name, keyword, value, valueType, highlighted, tdz }
 *      - console: array of console output { text, type }
 *      - explanation: { title, text } explaining what's happening
 */

const hoistingExamples = [
    {
        id: 'var-hoisting',
        title: 'var Hoisting',
        code: `console.log(greeting);  // What happens here?

var greeting = "Hello, World!";

console.log(greeting);  // And here?`,
        steps: [
            {
                phase: 'creation',
                phaseLabel: 'Creation Phase',
                phaseDesc: 'JavaScript scans the code and allocates memory for declarations',
                highlightLine: 3,
                memory: [
                    { name: 'greeting', keyword: 'var', value: 'undefined', valueType: 'undefined', highlighted: true },
                ],
                console: [],
                explanation: {
                    title: '🔍 Memory Allocation',
                    text: 'Before executing ANY code, JavaScript scans the entire script. It finds <code>var greeting</code> on line 3 and allocates memory for it, setting its initial value to <code>undefined</code>. This is hoisting!'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Phase — Line 1',
                phaseDesc: 'Now JavaScript runs the code line by line',
                highlightLine: 1,
                memory: [
                    { name: 'greeting', keyword: 'var', value: 'undefined', valueType: 'undefined', highlighted: true },
                ],
                console: [
                    { text: 'undefined', type: 'log' }
                ],
                explanation: {
                    title: '📤 console.log(greeting)',
                    text: 'JavaScript executes line 1. It looks up <code>greeting</code> in memory and finds it — but it\'s still <code>undefined</code> because the assignment hasn\'t happened yet. No error, just <code>undefined</code>.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Phase — Line 3',
                phaseDesc: 'Variable assignment happens during execution',
                highlightLine: 3,
                memory: [
                    { name: 'greeting', keyword: 'var', value: '"Hello, World!"', valueType: 'string', highlighted: true, justChanged: true },
                ],
                console: [
                    { text: 'undefined', type: 'log' }
                ],
                explanation: {
                    title: '✏️ Assignment: greeting = "Hello, World!"',
                    text: 'NOW the assignment executes. The variable <code>greeting</code> gets updated from <code>undefined</code> to <code>"Hello, World!"</code>. Remember: only declarations are hoisted, not assignments!'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Phase — Line 5',
                phaseDesc: 'Variable now has its assigned value',
                highlightLine: 5,
                memory: [
                    { name: 'greeting', keyword: 'var', value: '"Hello, World!"', valueType: 'string', highlighted: true },
                ],
                console: [
                    { text: 'undefined', type: 'log' },
                    { text: '"Hello, World!"', type: 'log' }
                ],
                explanation: {
                    title: '📤 console.log(greeting)',
                    text: 'Line 5 executes. Now <code>greeting</code> holds <code>"Hello, World!"</code>, so that\'s what gets logged. The variable has its proper value after the assignment on line 3.'
                }
            },
        ]
    },
    {
        id: 'function-hoisting',
        title: 'Function Hoisting',
        code: `// Can we call a function before it's declared?
sayHello();

function sayHello() {
  console.log("Hello from a hoisted function!");
}

sayHello();`,
        steps: [
            {
                phase: 'creation',
                phaseLabel: 'Creation Phase',
                phaseDesc: 'Function declarations are fully hoisted with their body',
                highlightLine: 4,
                memory: [
                    { name: 'sayHello', keyword: 'function', value: 'ƒ sayHello()', valueType: 'function', highlighted: true },
                ],
                console: [],
                explanation: {
                    title: '🔍 Function Declaration Found',
                    text: 'During the creation phase, JavaScript finds the <code>function sayHello()</code> declaration. Unlike <code>var</code>, function declarations are hoisted <strong>completely</strong> — both the name AND the function body are stored in memory.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Phase — Line 2',
                phaseDesc: 'The function can be called before its declaration!',
                highlightLine: 2,
                memory: [
                    { name: 'sayHello', keyword: 'function', value: 'ƒ sayHello()', valueType: 'function', highlighted: true },
                ],
                console: [
                    { text: '"Hello from a hoisted function!"', type: 'log' }
                ],
                explanation: {
                    title: '✅ sayHello() — It works!',
                    text: 'Even though <code>sayHello()</code> is called on line 2, before its declaration on line 4, it works perfectly. The entire function was already in memory from the creation phase. This is why function declarations are "fully hoisted."'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Phase — Line 4-6',
                phaseDesc: 'The declaration is skipped during execution',
                highlightLine: 4,
                memory: [
                    { name: 'sayHello', keyword: 'function', value: 'ƒ sayHello()', valueType: 'function', highlighted: false },
                ],
                console: [
                    { text: '"Hello from a hoisted function!"', type: 'log' }
                ],
                explanation: {
                    title: '⏭️ Function Declaration Skipped',
                    text: 'When execution reaches lines 4-6, JavaScript already processed this declaration during the creation phase. So it simply skips over it — no need to do anything again.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Phase — Line 8',
                phaseDesc: 'Calling the function after its declaration',
                highlightLine: 8,
                memory: [
                    { name: 'sayHello', keyword: 'function', value: 'ƒ sayHello()', valueType: 'function', highlighted: true },
                ],
                console: [
                    { text: '"Hello from a hoisted function!"', type: 'log' },
                    { text: '"Hello from a hoisted function!"', type: 'log' }
                ],
                explanation: {
                    title: '📤 sayHello() called again',
                    text: 'Same function is called again on line 8. Works exactly the same way — the function is already in memory. Both calls before and after the declaration produce the same result.'
                }
            },
        ]
    },
    {
        id: 'let-const-tdz',
        title: 'let/const & TDZ',
        code: `console.log(x);  // What happens?

let x = 10;

console.log(x);

const y = 20;
console.log(y);`,
        steps: [
            {
                phase: 'creation',
                phaseLabel: 'Creation Phase',
                phaseDesc: 'let and const are hoisted but NOT initialized',
                highlightLine: 3,
                memory: [
                    { name: 'x', keyword: 'let', value: null, valueType: 'tdz', highlighted: true, tdz: true },
                    { name: 'y', keyword: 'const', value: null, valueType: 'tdz', highlighted: true, tdz: true },
                ],
                console: [],
                explanation: {
                    title: '🔍 let & const Are Hoisted... Differently',
                    text: 'JavaScript does hoist <code>let</code> and <code>const</code> declarations — it knows they exist. But unlike <code>var</code>, they are NOT initialized. They exist in a <strong>"Temporal Dead Zone" (TDZ)</strong> until the code reaches their declaration.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Phase — Line 1',
                phaseDesc: 'Accessing a variable in the TDZ throws an error!',
                highlightLine: 1,
                memory: [
                    { name: 'x', keyword: 'let', value: null, valueType: 'tdz', highlighted: true, tdz: true },
                    { name: 'y', keyword: 'const', value: null, valueType: 'tdz', highlighted: false, tdz: true },
                ],
                console: [
                    { text: '❌ ReferenceError: Cannot access \'x\' before initialization', type: 'error' }
                ],
                explanation: {
                    title: '💥 ReferenceError!',
                    text: '<code>x</code> is in the Temporal Dead Zone (TDZ). Even though JavaScript knows <code>x</code> exists (it was hoisted), you cannot access it before the <code>let x = 10</code> line executes. This is JavaScript\'s way of preventing bugs — much safer than <code>var</code>\'s silent <code>undefined</code>.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Phase — Line 3',
                phaseDesc: 'The variable leaves the TDZ when its declaration is reached',
                highlightLine: 3,
                memory: [
                    { name: 'x', keyword: 'let', value: '10', valueType: 'number', highlighted: true, justChanged: true },
                    { name: 'y', keyword: 'const', value: null, valueType: 'tdz', highlighted: false, tdz: true },
                ],
                console: [
                    { text: '❌ ReferenceError: Cannot access \'x\' before initialization', type: 'error' }
                ],
                explanation: {
                    title: '✅ x Leaves the TDZ',
                    text: 'When execution reaches line 3, <code>x</code> is initialized with the value <code>10</code>. It exits the Temporal Dead Zone and becomes a normal, accessible variable. From this point on, <code>x</code> can be used.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Phase — Line 5',
                phaseDesc: 'x is now accessible after its declaration',
                highlightLine: 5,
                memory: [
                    { name: 'x', keyword: 'let', value: '10', valueType: 'number', highlighted: true },
                    { name: 'y', keyword: 'const', value: null, valueType: 'tdz', highlighted: false, tdz: true },
                ],
                console: [
                    { text: '❌ ReferenceError: Cannot access \'x\' before initialization', type: 'error' },
                    { text: '10', type: 'log' }
                ],
                explanation: {
                    title: '📤 console.log(x)',
                    text: 'Now <code>x</code> has the value <code>10</code> and can be logged successfully. The TDZ only exists between the start of the scope and the declaration line.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Phase — Line 7-8',
                phaseDesc: 'const works the same as let regarding the TDZ',
                highlightLine: 7,
                memory: [
                    { name: 'x', keyword: 'let', value: '10', valueType: 'number', highlighted: false },
                    { name: 'y', keyword: 'const', value: '20', valueType: 'number', highlighted: true, justChanged: true },
                ],
                console: [
                    { text: '❌ ReferenceError: Cannot access \'x\' before initialization', type: 'error' },
                    { text: '10', type: 'log' },
                    { text: '20', type: 'log' }
                ],
                explanation: {
                    title: '✅ const y = 20',
                    text: '<code>const</code> exits the TDZ at line 7. It works identically to <code>let</code> regarding hoisting and the TDZ. The only difference: <code>const</code> cannot be reassigned after initialization.'
                }
            },
        ]
    },
    {
        id: 'var-vs-function',
        title: 'var vs Function',
        code: `console.log(myVar);
console.log(myFunc);

var myVar = "I'm a variable";

function myFunc() {
  return "I'm a function";
}

console.log(myVar);
console.log(myFunc());`,
        steps: [
            {
                phase: 'creation',
                phaseLabel: 'Creation Phase',
                phaseDesc: 'Both var and function declarations are hoisted, but differently',
                highlightLine: 4,
                memory: [
                    { name: 'myVar', keyword: 'var', value: 'undefined', valueType: 'undefined', highlighted: true },
                    { name: 'myFunc', keyword: 'function', value: 'ƒ myFunc()', valueType: 'function', highlighted: true },
                ],
                console: [],
                explanation: {
                    title: '🔍 Two Types of Hoisting',
                    text: 'JavaScript finds both declarations: <code>var myVar</code> gets hoisted with value <code>undefined</code>, while <code>function myFunc()</code> gets hoisted with its <strong>complete function body</strong>. This is the key difference!'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Phase — Line 1',
                phaseDesc: 'var is hoisted but undefined',
                highlightLine: 1,
                memory: [
                    { name: 'myVar', keyword: 'var', value: 'undefined', valueType: 'undefined', highlighted: true },
                    { name: 'myFunc', keyword: 'function', value: 'ƒ myFunc()', valueType: 'function', highlighted: false },
                ],
                console: [
                    { text: 'undefined', type: 'log' }
                ],
                explanation: {
                    title: '📤 console.log(myVar) → undefined',
                    text: '<code>myVar</code> was hoisted as <code>var</code>, so it exists in memory but holds <code>undefined</code>. The assignment <code>"I\'m a variable"</code> hasn\'t happened yet.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Phase — Line 2',
                phaseDesc: 'Function is fully hoisted with its body',
                highlightLine: 2,
                memory: [
                    { name: 'myVar', keyword: 'var', value: 'undefined', valueType: 'undefined', highlighted: false },
                    { name: 'myFunc', keyword: 'function', value: 'ƒ myFunc()', valueType: 'function', highlighted: true },
                ],
                console: [
                    { text: 'undefined', type: 'log' },
                    { text: 'ƒ myFunc()', type: 'log' }
                ],
                explanation: {
                    title: '📤 console.log(myFunc) → ƒ myFunc()',
                    text: '<code>myFunc</code> was hoisted as a function declaration, so the entire function is available. Logging it shows the function itself — you could even call it here and it would work!'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Phase — Line 4',
                phaseDesc: 'Assignment of var happens now',
                highlightLine: 4,
                memory: [
                    { name: 'myVar', keyword: 'var', value: '"I\'m a variable"', valueType: 'string', highlighted: true, justChanged: true },
                    { name: 'myFunc', keyword: 'function', value: 'ƒ myFunc()', valueType: 'function', highlighted: false },
                ],
                console: [
                    { text: 'undefined', type: 'log' },
                    { text: 'ƒ myFunc()', type: 'log' }
                ],
                explanation: {
                    title: '✏️ myVar = "I\'m a variable"',
                    text: 'The assignment finally executes. <code>myVar</code> transitions from <code>undefined</code> to <code>"I\'m a variable"</code>.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution Phase — Lines 10-11',
                phaseDesc: 'Both variables now have their proper values',
                highlightLine: 10,
                memory: [
                    { name: 'myVar', keyword: 'var', value: '"I\'m a variable"', valueType: 'string', highlighted: true },
                    { name: 'myFunc', keyword: 'function', value: 'ƒ myFunc()', valueType: 'function', highlighted: true },
                ],
                console: [
                    { text: 'undefined', type: 'log' },
                    { text: 'ƒ myFunc()', type: 'log' },
                    { text: '"I\'m a variable"', type: 'log' },
                    { text: '"I\'m a function"', type: 'log' }
                ],
                explanation: {
                    title: '✅ Everything Works as Expected Now',
                    text: 'After the assignment, both <code>myVar</code> and <code>myFunc</code> behave as expected. The key takeaway: <code>var</code> hoists with <code>undefined</code>, functions hoist with their complete body.'
                }
            },
        ]
    },
]

export default hoistingExamples
