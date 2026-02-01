import axios from 'axios';
import React, { useState } from 'react'
import { useEffect } from 'react';
const API_URL = 'http://localhost:5000/posts';
function Posts() {

  //Create state to store posts
  const [posts, setPosts] = useState([]);
  //Create state to handle input fields
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');

    //create a state to store edit id
    const [editId, setEditId] = useState(null);
  //useEffect to fetch Api once after the component is rendered
  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = () => {
    //fetch data from the API
    axios.get(API_URL)
      .then((response) => {
        setPosts(response.data);
      });
  };

  //Post Method to add a new post
  const addPost = () => {
    if(title === '' || body === ''){
        alert('Please fill in all fields');
        return;
    }
    axios.post(API_URL, {title,body})//request{title, body}
      .then((response) => {
        //Refresh the posts list
        setPosts([...posts, response.data]);
        //Clear input fields
        setTitle('');
        setBody('');
      });
  };
  const startEdit = (post) => () => {
    setEditId(post.id);
    setTitle(post.title);
    setBody(post.body);
  };

  //update method request to the server
  const updatePost = () => {
    if(title === '' || body === ''){
        alert('Please fill in all fields');
        return;
    }
    axios.put(`${API_URL}/${editId}`, {title, body})//request send to the server
      .then(() => {
        //update the posts list in the UI
        setPosts(posts.map(p => 
          p.id === editId ? {...p, title, body} : p));
        cancelEdit();
      }); 
  };
  const cancelEdit = () => {
    setEditId(null);
    setTitle('');
    setBody('');
  };

  //delete method to remove a post
  const deletePost = (id) => {
    axios.delete(`${API_URL}/${id}`)//request to the server
      .then(() => {
        //update the posts list in the UI
        setPosts(posts.filter(p => p.id !== id));
      });
  };
  return (
    <div className="container">
      <h3>React JS + Express JS + JSON - CRUD Operation</h3>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {
            posts.map((post)=>(
              <tr>
                <td key={post.id}>{post.id}</td>
                <td>{post.title}</td>
                <td>{post.body}</td>
                <td>
                  <button className="btn btn-primary btn-sm" onClick={startEdit(post)} >Edit</button>
                  <button className="btn btn-danger btn-sm" onClick = {() => {deletePost(post.id)}} style={{marginLeft: '10px'}}>Delete</button>
                </td>
              </tr>
            ))
          }
        </tbody>
        <tfoot>
            <tr>
                <td></td>
                <td><input type="text" className="form-control" placeholder="Title" onChange={(e)=>setTitle(e.target.value)} value={title}/></td>
                <td><input type="text" className="form-control" placeholder="Body" onChange={(e)=>setBody(e.target.value)} value={body}/></td>
                <td>
                  {editId ?(
                  <>
                    <button className="btn btn-success btn-sm" onClick={updatePost} >Update Post</button>
                    <button className="btn btn-secondary btn-sm ms-2" onClick={cancelEdit}>Cancel</button>
                  </>):
                  (<button className="btn btn-success btn-sm" onClick={addPost} >Add Post</button>)
                  }
                </td>
            </tr>
        </tfoot>
      </table>
    </div>
  )
}

export default Posts
