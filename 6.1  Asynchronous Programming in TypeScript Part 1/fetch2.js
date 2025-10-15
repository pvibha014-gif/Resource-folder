import axios from 'axios';
async function getPosts(){
    try{
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
        console.log('posts', response.data)
    }
    catch(error){ 
        console.error('error', error);
    }
}
getPosts();