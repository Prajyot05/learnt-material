import React, { createContext, useReducer } from 'react'

export const PostList = createContext({
    postList: [],
    addPost: () => {},
    deletePost: () => {}
});

const postListReducer = (currentPostList, action) => {
    let newPostList = currentPostList;
    if(action.type === 'DELETE_POST'){
        newPostList = currentPostList.filter((post) => post.id !== action.payload.postID);
    }
    else if(action.type === 'ADD_POST'){
        newPostList = [action.payload, ...currentPostList]
    }
    return newPostList;
}

const PostListProvider = ({children}) => {

    const [postList, dispatchPostList] = useReducer(postListReducer, DEFAULT_POST_LIST);

    const addPost = (userID, postTitle, postBody, reactions, tags) => {
        dispatchPostList({
            type: 'ADD_POST',
            payload: {
                id: Date.now(),
                title: postTitle,
                body: postBody,
                reactions,
                userID,
                tags
            }
        })
    }

    const deletePost = (postID) => {
        dispatchPostList({
            type: 'DELETE_POST',
            payload: {
                postID,
            },
        })
    }

    return <PostList.Provider value={{postList, addPost, deletePost}}>
        {children}
    </PostList.Provider>
}

const DEFAULT_POST_LIST = [
    {
    id: '1',
    title: 'Going to Mumbai',
    body: 'Hi friends, I am going to Mumbai for my vacations.',
    reactions: 0,
    userID: 'user-9',
    tags: ['vacation', 'Mumbai', 'Vadapav']
    },
    {
    id: '2',
    title: 'Passed BTech',
    body: 'Ho gaya finally 😭😭😭😭',
    reactions: 5,
    userID: 'user-12',
    tags: ['BTech', 'Relieved']
    },
];

export default PostListProvider;