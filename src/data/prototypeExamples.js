/**
 * Prototype Chain Examples Data
 */

const prototypeExamples = [
    {
        id: 'basic-prototype',
        title: 'Basic Object Prototype',
        code: `const animal = {
  eats: true
};

const rabbit = {
  jumps: true,
  __proto__: animal
};

console.log(rabbit.jumps); // true
console.log(rabbit.eats);  // true
console.log(rabbit.sleeps); // undefined`,
        steps: [
            {
                phase: 'creation',
                phaseLabel: 'Global Creation Phase',
                phaseDesc: 'Setting up the global scope',
                highlightLine: 1,
                objects: [],
                console: [],
                explanation: {
                    title: '🌐 Initialization',
                    text: 'The engine sets up the execution context and creates the object bindings.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 1',
                phaseDesc: 'Creating the animal object',
                highlightLine: 1,
                objects: [
                    { id: 'animal', name: 'animal', type: 'object', properties: [{ key: 'eats', value: 'true' }], protoId: 'Object.prototype', highlighted: true }
                ],
                console: [],
                explanation: {
                    title: '📦 Creating Base Object',
                    text: 'The <code>animal</code> object is created. By default, its internal [[Prototype]] points to <code>Object.prototype</code>.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 5',
                phaseDesc: 'Creating the rabbit object',
                highlightLine: 5,
                objects: [
                    { id: 'animal', name: 'animal', type: 'object', properties: [{ key: 'eats', value: 'true' }], protoId: 'Object.prototype', highlighted: false },
                    { id: 'rabbit', name: 'rabbit', type: 'object', properties: [{ key: 'jumps', value: 'true' }], protoId: 'animal', highlighted: true }
                ],
                console: [],
                explanation: {
                    title: '🐰 Creating Derived Object',
                    text: 'The <code>rabbit</code> object is created. We explicitly set its [[Prototype]] using <code>__proto__</code> to point to <code>animal</code>.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 10',
                phaseDesc: 'Accessing own property',
                highlightLine: 10,
                objects: [
                    { id: 'animal', name: 'animal', type: 'object', properties: [{ key: 'eats', value: 'true' }], protoId: 'Object.prototype', highlighted: false },
                    { id: 'rabbit', name: 'rabbit', type: 'object', properties: [{ key: 'jumps', value: 'true', highlighted: true }], protoId: 'animal', highlighted: true }
                ],
                console: [
                    { text: 'true', type: 'log' }
                ],
                explanation: {
                    title: '🏠 Own Property Found',
                    text: 'We access <code>rabbit.jumps</code>. The engine checks the <code>rabbit</code> object itself, finds the property, and returns it.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 11',
                phaseDesc: 'Accessing inherited property',
                highlightLine: 11,
                objects: [
                    { id: 'animal', name: 'animal', type: 'object', properties: [{ key: 'eats', value: 'true', highlighted: true }], protoId: 'Object.prototype', highlighted: true },
                    { id: 'rabbit', name: 'rabbit', type: 'object', properties: [{ key: 'jumps', value: 'true' }], protoId: 'animal', highlighted: true }
                ],
                console: [
                    { text: 'true', type: 'log' },
                    { text: 'true', type: 'log' }
                ],
                explanation: {
                    title: '🔗 Traversing the Prototype Chain',
                    text: 'We access <code>rabbit.eats</code>. The engine doesn\'t find it on <code>rabbit</code>, so it follows the [[Prototype]] link to <code>animal</code>. It finds it there and returns it.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 12',
                phaseDesc: 'Accessing missing property',
                highlightLine: 12,
                objects: [
                    { id: 'Object.prototype', name: 'Object.prototype', type: 'object', properties: [{ key: 'toString', value: 'ƒ' }, { key: 'hasOwnProperty', value: 'ƒ' }], protoId: 'null', highlighted: true },
                    { id: 'animal', name: 'animal', type: 'object', properties: [{ key: 'eats', value: 'true' }], protoId: 'Object.prototype', highlighted: true },
                    { id: 'rabbit', name: 'rabbit', type: 'object', properties: [{ key: 'jumps', value: 'true' }], protoId: 'animal', highlighted: true }
                ],
                console: [
                    { text: 'true', type: 'log' },
                    { text: 'true', type: 'log' },
                    { text: 'undefined', type: 'log' }
                ],
                explanation: {
                    title: '🛑 Reaching the End of the Chain',
                    text: 'We look up <code>rabbit.sleeps</code>. The engine checks <code>rabbit</code>, then <code>animal</code>, then <code>Object.prototype</code>. It reaches <code>null</code> without finding it, so it returns <code>undefined</code>.'
                }
            }
        ]
    },
    {
        id: 'constructor-functions',
        title: 'Constructor Functions',
        code: `function Person(name) {
  this.name = name;
}

Person.prototype.greet = function() {
  return "Hi, I am " + this.name;
};

const alice = new Person("Alice");
console.log(alice.greet()); // "Hi, I am Alice"`,
        steps: [
            {
                phase: 'creation',
                phaseLabel: 'Creation Phase',
                phaseDesc: 'Hoisting the Person function',
                highlightLine: 1,
                objects: [
                    { id: 'Person.prototype', name: 'Person.prototype', type: 'object', properties: [{ key: 'constructor', value: 'ƒ Person()' }], protoId: 'Object.prototype', highlighted: false },
                    { id: 'Person', name: 'Person', type: 'function', properties: [{ key: 'prototype', value: 'Person.prototype' }], protoId: 'Function.prototype', highlighted: true }
                ],
                console: [],
                explanation: {
                    title: '🏗️ Constructor Preparation',
                    text: 'Functions automatically get a <code>prototype</code> property that is an object containing a <code>constructor</code> property.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 5',
                phaseDesc: 'Adding to prototype',
                highlightLine: 5,
                objects: [
                    { id: 'Person.prototype', name: 'Person.prototype', type: 'object', properties: [{ key: 'constructor', value: 'ƒ Person()' }, { key: 'greet', value: 'ƒ', highlighted: true }], protoId: 'Object.prototype', highlighted: true },
                    { id: 'Person', name: 'Person', type: 'function', properties: [{ key: 'prototype', value: 'Person.prototype' }], protoId: 'Function.prototype', highlighted: false }
                ],
                console: [],
                explanation: {
                    title: '🔧 Extending the Prototype',
                    text: 'We add a <code>greet</code> method to <code>Person.prototype</code>. All instances created by <code>Person</code> will share this method.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 9',
                phaseDesc: 'Using the new keyword',
                highlightLine: 9,
                objects: [
                    { id: 'Person.prototype', name: 'Person.prototype', type: 'object', properties: [{ key: 'constructor', value: 'ƒ Person()' }, { key: 'greet', value: 'ƒ' }], protoId: 'Object.prototype', highlighted: false },
                    { id: 'Person', name: 'Person', type: 'function', properties: [{ key: 'prototype', value: 'Person.prototype' }], protoId: 'Function.prototype', highlighted: false },
                    { id: 'alice', name: 'alice', type: 'object', properties: [{ key: 'name', value: '"Alice"' }], protoId: 'Person.prototype', highlighted: true }
                ],
                console: [],
                explanation: {
                    title: '✨ Instance Creation',
                    text: 'The <code>new</code> keyword creates a new object and automatically sets its [[Prototype]] to <code>Person.prototype</code>.'
                }
            },
            {
                phase: 'execution',
                phaseLabel: 'Execution — Line 10',
                phaseDesc: 'Method invocation',
                highlightLine: 10,
                objects: [
                    { id: 'Person.prototype', name: 'Person.prototype', type: 'object', properties: [{ key: 'constructor', value: 'ƒ Person()' }, { key: 'greet', value: 'ƒ', highlighted: true }], protoId: 'Object.prototype', highlighted: true },
                    { id: 'alice', name: 'alice', type: 'object', properties: [{ key: 'name', value: '"Alice"' }], protoId: 'Person.prototype', highlighted: true }
                ],
                console: [
                    { text: '"Hi, I am Alice"', type: 'log' }
                ],
                explanation: {
                    title: '🔗 Method Lookup',
                    text: '<code>alice</code> doesn\'t have <code>greet</code> on itself, so the engine looks up the prototype chain to <code>Person.prototype</code> and executes it there. The <code>this</code> context points to <code>alice</code>.'
                }
            }
        ]
    }
];

export default prototypeExamples;
