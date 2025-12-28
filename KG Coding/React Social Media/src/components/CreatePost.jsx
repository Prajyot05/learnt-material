import React, { useContext, useRef } from 'react'
import {PostList} from '../store/post-list-store';

function CreatePost() {
  const {addPost} = useContext(PostList);

  const userIDElement = useRef();
  const postTitleElement = useRef();
  const postBodyElement = useRef();
  const reactionsElement = useRef();
  const tagsElement = useRef();

  const handleSubmit = (event) => {
    event.preventDefault();
    const userID = userIDElement.current.value;
    const postTitle = postTitleElement.current.value;
    const postBody = postBodyElement.current.value;
    const reactions = reactionsElement.current.value;
    const tags = tagsElement.current.value.split(' ');

    userIDElement.current.value = "";
    postTitleElement.current.value = "";
    postBodyElement.current.value = "";
    reactionsElement.current.value = "";
    tagsElement.current.value = "";

    addPost(userID, postTitle, postBody, reactions, tags);
  }

  return (
    <form className='create-post' onSubmit={handleSubmit}>
        <div className="mb-3">
            <label htmlFor="userID" className="form-label">Enter your user ID.</label>
            <input type="text" ref={userIDElement} className="form-control" id="userID" placeholder="Your user ID"/>
        </div>

        <div className="mb-3">
            <label htmlFor="title" className="form-label">Post Title</label>
            <input type="text" ref={postTitleElement} className="form-control" id="title" placeholder="What's the title?"/>
        </div>

        <div className="mb-3">
            <label htmlFor="body" className="form-label">Post Content</label>
            <textarea rows={3} ref={postBodyElement} type="text" className="form-control" id="body" placeholder="Write out the details."/>
        </div>

        <div className="mb-3">
            <label htmlFor="reactions" className="form-label">Number of Reactions</label>
            <input type="text" ref={reactionsElement} className="form-control" id="reactions" placeholder="How many people have reacted to this post."/>
        </div>

        <div className="mb-3">
            <label htmlFor="tags" className="form-label">Tags</label>
            <input type="text" ref={tagsElement} className="form-control" id="tags" placeholder="Enter all tags seperated by a space."/>
        </div>
        
        <button type="submit" className="btn btn-primary">Post</button>
    </form>
  )
}

export default CreatePost