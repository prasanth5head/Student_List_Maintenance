//import the express module
const express = require('express');
//import the cors module
const cors = require('cors');
//import file system module
const fs = require('fs');

//create an instance of express
const app = express();
const PORT = 5000;

//middleware to parse json data
app.use(express.json());
//middleware to enable CORS
app.use(cors());


//read -function
const readData =() =>{
    const data = fs.readFileSync('data.json');
    return JSON.parse(data);
};

//write - function
const writeData = (data) => {
    fs.writeFileSync('data.json', JSON.stringify(data, null, 2));
};

//GET endpoint to fetch all posts

app.get('/posts', (req, res) => {
    const data = readData();
    console.log('GET /posts →', data);
    res.json(data.posts);
});

//post method to add a new post
app.post('/posts', (req, res) => {
    const data = readData();
    //new post value from request body
    const newPost = {
        id: data.posts.length + 1,
        title: req.body.title,
        body: req.body.body
    };
    //add the new post to existing posts
    data.posts.push(newPost);
    writeData(data);
    res.status(201).json(newPost);
});

//PUT endpoint to update a post
app.put('/posts/:id', (req, res) => {
    //read existing data
    const data = readData();
    //get post id from url and convert that to number
    const postId = Number(req.params.id);
    //update that matching post
    data.posts = data.posts.map(p => 
        p.id === postId ? {...p,...req.body} : p
    );
    //save the updated data back to the file
    writeData(data);
    res.json({message: 'Post updated successfully'});
});

//DELETE endpoint to delete a post
app.delete('/posts/:id', (req, res) => {
    //read existing data
    const data = readData();
    //get post id from url and convert that to number
    const postId = Number(req.params.id);
    //filter out the post to be deleted
    data.posts = data.posts.filter(p => p.id !== postId);
    //save the updated data back to the file
    writeData(data);
    res.json({message: 'Post deleted successfully'});
});
//start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
