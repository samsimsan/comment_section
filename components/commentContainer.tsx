import { Comment, DataContext, Reply } from '@/providers/dataContext'
import React, { useContext, useEffect, useState } from 'react'
import ReplyInputContainer from './replyInputContainer'
import Image from 'next/image';
import { Dot, ThumbsDown, ThumbsUp } from 'lucide-react';
import { formatDistanceToNow } from "date-fns";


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
  const [time, setTime] = useState(formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true }));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true }));
    }, 60000); // update every 1 min
    return () => clearInterval(interval);
  }, [comment.createdAt]);

  const handleReplyClick = () => {
    setReplyClicked(true);
  };

  const handleCreateReply = (cancelReply: boolean) => {
    if (newReply.trim() === "" || cancelReply) {
      setReplyClicked(false); // Close the reply input after submission
      setNewReply("");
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
      <hr className={`border-t-2 border-gray-200 rounded-md ${reply ? "hidden" : "mb-2 mt-6"}`} />
      <div className={`text-sm text-justify grid grid-cols-[auto_1fr] gap-x-4 gap-2 mr-4 ${reply && "ml-10 mt-2"}`}>
        <Image
          src={comment.user.image.png}
          alt='userImage'
          width={reply ? 30 : 37}
          height={reply ? 30 : 37}
          className='row-span-2'
        />
        <div className="flex items-center">
          <h2 className="font-semibold text-gray-800">{comment.user.username}</h2>
          <Dot className="text-gray-500 h-4 w-4" />
          <p className="text-gray-400 font-medium text-sm">{time}</p>
        </div>


        <p className=" text-gray-600 whitespace-pre-wrap break-words">
          {comment.content}
        </p>


        <div className="text-sm font-medium text-gray-500 flex col-start-2 items-center">
          <p className="p-0 text-gray-500 hover:text-slate-600 active:text-slate-800" onClick={handleReplyClick}>Reply</p>
          <Dot className="text-gray-500 h-4 w-4" />
          <p className="p-0 text-gray-500 hover:text-slate-600">Share</p>
          <Dot className="text-gray-500 h-4 w-4" />
          <p className="text-sm">100 Likes</p>
          <Dot className="text-gray-500 h-4 w-4" />
          <p className="p-0 text-gray-500 hover:text-slate-600"><ThumbsUp className="h-4 w-4" /></p>
          <Dot className="text-gray-500 h-4 w-4" />
          <p className="p-0 text-gray-500 hover:text-slate-600"><ThumbsDown className="h-4 w-4" /></p>
        </div>
        {/* 

        <button
          onClick={handleReplyClick}
          className='bg-gray-300 hover:bg-gray-300/60 transition duration-150 px-3 py-1 mt-4 text-sm text-gray-700 font-medium'
        >
          Reply
        </button> */}
      </div>
      {replyClicked && (<ReplyInputContainer input={newReply} setInput={setNewReply} isReply={reply} submitReply={(cancelreply) => handleCreateReply(cancelreply)} />)}
    </>
  )
}

export default CommentContainer