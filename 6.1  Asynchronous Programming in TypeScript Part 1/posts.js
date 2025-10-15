import axios from 'axios';

const newPost = {
    title: 'my new post is here',
    body: 'this is a trial',
    userId: 2,
};

axios.post('https://jsonplaceholder.typicode.com/posts', newPost)
.then(response=>{
    console.log('created', response.data);
});