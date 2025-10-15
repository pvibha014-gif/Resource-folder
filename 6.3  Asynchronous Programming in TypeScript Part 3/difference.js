// promise vs observable
// // promise- single asyn event and it returns one value
// fetch or async/await 

const promise = new Promise((resolve, reject) =>{
    setTimeout(()=> resolve('data recieved'), 1000);
})

promise.then(data=> console.log(data));

// observables - multiple values over time


import { Observable } from 'rxjs';

const observable = new Observable((subscriber) =>{

    subscriber.next('first data');
    setTimeout(() =>subscriber.next('second data'), 1000);
    setTimeout(()=>subscriber.complete(), 2000);
});


observable.subscribe({
    next: data => console.log(data),
    complete: ()=>console.log('done'),
})


