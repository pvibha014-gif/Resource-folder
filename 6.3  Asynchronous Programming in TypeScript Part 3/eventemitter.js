// event emitter  - basic usage

const EventEmitter = require('events');
const myEmitter = new EventEmitter();

// listen 

myEmitter.on('data recieved', () =>{
    console.log('data came');
})


//  emit 

myEmitter.emit('data recieved');


// emitting with arguments


myEmitter.on('helloo', (nameeee)=>{
    console.log(`sup ${nameeee}`);
})
myEmitter.emit('helloo', 'prashant');

// one time event

myEmitter.once('init', ()=>{
    console.log('last part of module 6');
});

myEmitter.emit('init');
myEmitter.emit('init');


// remove listner

function say(){
    console.log('helloo you');
}

myEmitter.on('hi', say);
myEmitter.removeListener('hi', say);

myEmitter.emit('hi', say);
