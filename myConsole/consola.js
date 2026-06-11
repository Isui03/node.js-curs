const out = getStreamSomehow();
const err = getStreamSomehow();
const myConsole = new console.Console(out, err);

myConsole.log('hello world');

myConsole.log('hello %s', 'world');

myConsole.error(new Error('Whoops, something bad happened'));

const name = 'Will Robinson';
myConsole.warn(`Danger ${name}! Danger!`);
