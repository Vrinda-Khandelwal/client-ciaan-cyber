const Post = require('../models/Post');

exports.getPosts = async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 }).populate('author');
  res.send(posts);
};

exports.createPost = async (req, res) => {
  const post = await Post.create({ content: req.body.content, author: req.user._id });
  res.send(post);
};