// this section allows to create new comments

"use client";

import useComments from "@/hooks/useComments";
import useCurrentuser from "@/hooks/useCurrentuser";
import { DataContext } from "@/providers/dataContext";
import { useContext, useState } from "react";
import { v4 as uuidv4 } from 'uuid';

const NewCommentBox = () => {

  const context = useContext(DataContext);
  if (!context) {
    throw new Error("NewCommentBox must be used within a DataContextProvider");
  };

  const { useCurrentuserProfile, setAllcomments, commentCount } = context;

  const [newComment, setNewComment] = useState("");

  const addNewComment = () => {
    if (newComment.trim() === "") return;

    const comment = {
      id: String(commentCount.current++), // Increment comment count for new comment ID
      content: newComment,
      createdAt: new Date().toISOString(),
      score: 0,
      user: useCurrentuserProfile,
      replies: [],
    };

    setAllcomments((prevComments) => [comment, ...prevComments]);
    setNewComment(""); // Clear the input after submission
  };

  return (
    <div className='w-full p-4'>
      <textarea
        value={newComment}
        onChange={(e) => setNewComment(e.target.value)}
        placeholder="Write a comment..."
        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={addNewComment}
        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
      >
        Submit Comment
      </button>
    </div>
  )
}

export default NewCommentBox