const express = require("express");
const app = express();
app.use(express.json());


let posts = [];
let postIdCounter = 1;
let commentIdCounter = 1;



app.get("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);

  const post = posts.find(p => p.id === id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  res.json(post.comments);
});


app.get("/posts/:id", (req, res) => {
  const id = Number(req.params.id);

  const post = posts.find(p => p.id === id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  res.json(post);
});


app.post("/posts", (req, res) => {
  const { text, author } = req.body;

  const newPost = {
    id: postIdCounter++,
    text,
    author,
    comments: []
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

app.put("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const { text } = req.body;

  const post = posts.find(p => p.id === id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  post.text = text;
  res.json(post);
});


app.delete("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const initialLength = posts.length;

  posts = posts.filter(p => p.id !== id);

  if (posts.length === initialLength)
    return res.status(404).json({ error: "Post not found" });

  res.json({ message: "Post deleted" });
});


app.get("/posts", (req, res) => {
  res.json(posts);
});

app.post("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  const { text, author } = req.body;

  const post = posts.find(p => p.id === id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  const newComment = {
    id: commentIdCounter++,
    text,
    author
  };

  post.comments.push(newComment);
  res.status(201).json(newComment);
});


app.get("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);

  const post = posts.find(p => p.id === id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  res.json(post.comments);
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});