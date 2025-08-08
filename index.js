const express = require('express');
const app = express();
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const methodOverride = require('method-override');


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

let port = 8080;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});


let posts = [
    {
        id : uuidv4(),
        username: 'Admin',
        content: 'This is the first post on my blog!'
    },
    {
        id : uuidv4(),
        username: 'Adnan',
        content: 'I love this blog!'
    } , 
    {
        id : uuidv4(),
        username: 'Zubair',
        content: 'I love my train business!'
    }  
]
app.get('/posts', (req, res) => {
    res.render("index.ejs", { posts });
}); 
app.get('/posts/new', (req, res) => {
    res.render("new.ejs");
}); 

app.post('/posts', (req, res) => {
    const { username, content } = req.body;
    let id = uuidv4();
    posts.push({id , username, content });
    res.redirect('/posts');
});  

app.get('/posts/:id', (req, res) => {
    let { id } = req.params;
    console.log(id);
    let post = posts.find((post) => id === post.id);
    res.render("show.ejs", { post }); 
});

app.patch('/posts/:id', (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;
    let post = posts.find((post) => id === post.id);
    post.content = newContent; 
    res.redirect("/posts");
});

app.get('/posts/:id/edit', (req, res) => {
    let { id } = req.params;
    let post = posts.find((post) => id === post.id);
    res.render("edit.ejs", { post }); 
});

app.delete('/posts/:id', (req, res) => {
    let { id } = req.params;
    posts = posts.filter((post) => id !== post.id);
    res.redirect("/posts");
}); 