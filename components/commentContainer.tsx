import { Comment, DataContext, Reply } from '@/providers/dataContext'
import React, { useContext, useState } from 'react'
import ReplyInputContainer from './replyInputContainer'
import { v4 as uuidv4 } from 'uuid';


interface CommentContainerProps {
  comment: Comment | Reply,
  reply: boolean
}

const CommentContainer = ({ comment, reply }: CommentContainerProps) => {

  const context = useContext(DataContext);
  if (!context) {
    throw new Error("NewCommentBox must be used within a DataContextProvider");
  };

  const { useCurrentuserProfile, setAllcomments, commentCount } = context;
  const [replyClicked, setReplyClicked] = useState(false);
  const [newReply, setNewReply] = useState("");


  const handleReplyClick = () => {
    setReplyClicked(true);
  };

  const handleCreateReply = () => {
    if (newReply.trim() === "") {
      setReplyClicked(false); // Close the reply input after submission
      return
    };

    const reply: Reply = {
      id: String(commentCount.current++),
      content: newReply,
      createdAt: new Date().toISOString(),
      score: 0,
      user: useCurrentuserProfile,
      replyingTo: comment.user.username, // Assuming the reply is directed to the comment's user
    };

    setAllcomments((prevComments) => {
      return prevComments.map((c) => {
        if (c.id === comment.id) {
          return {
            ...c,
            replies: [...c.replies, reply] // Add the new reply to the existing replies
          };
        }

        const hasReply = c.replies.some(r => r.id === comment.id);
        if (hasReply) {
          return {
            ...c,
            replies: [...c.replies, reply] // Add the new reply to the existing replies
          }
        }
        return c; // Return the comment unchanged if it doesn't match
      });
    });

    setNewReply(""); // Clear the input after submission
    setReplyClicked(false); // Close the reply input after submission
  };

  return (
    <>
      <div className={`bg-stone-200 p-4 rounded-lg ${reply ? 'ml-4' : ''}`}>
        <h2>{comment.user.username}</h2>
        <p>{comment.content}</p>
        <p>{comment.createdAt}</p>
        <button
          onClick={handleReplyClick}
          className='bg-gray-300 hover:bg-gray-300/60 transition duration-150 px-3 py-1 mt-4 text-sm text-gray-700 font-medium'
        >
          Reply
        </button>
      </div>
      {replyClicked && (<ReplyInputContainer input={newReply} setInput={setNewReply} isReply={reply} submitReply={() => handleCreateReply()} />)}
    </>
  )
}

export default CommentContainer