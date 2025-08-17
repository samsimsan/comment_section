// this section allows to create new comments

"use client";

import { DataContext } from "@/providers/dataContext";
import Image from "next/image";
import { useContext, useRef, useState } from "react";

const NewCommentBox = () => {

  const context = useContext(DataContext);
  if (!context) {
    throw new Error("NewCommentBox must be used within a DataContextProvider");
  };

  const { useCurrentuserProfile, setAllcomments, commentCount } = context;
  const [signOutClicked, setsignOutClicked] = useState<boolean>(false);
  const [newComment, setNewComment] = useState("");
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleSignout = () => {
    setsignOutClicked(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    };
    timerRef.current = setTimeout(() => setsignOutClicked(false), 2000);
  }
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
    <>
      <section className='flex justify-between items-center text-center'>
        <div>
          <h1 className='font-black text-gray-800 text-5xl'>{commentCount.current}</h1>
          <p className=' text-gray-400/70 font-medium'>comments</p>
        </div>
        <div>
          <button onClick={handleSignout} className='inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 border-input hover:text-accent-foreground bg-transparent hover:bg-gray-100/50 active:bg-gray-300 sm:text-lg sm:px-10 sm:py-6 border-2 border-gray-300 text-gray-700 font-semibold'>Sign Out</button>
          <p className={`${signOutClicked ? "text-gray-400" : "text-transparent"} text-xs mt-2 transition duration-150 `}>
            This is just placeholder!
          </p>
        </div>
      </section >
      <hr className='my-4  border-t-2 border-gray-200 rounded-md' />
      <div className='grid grid-cols-[auto_1fr] gap-x-4 gap-2 mb-4'>
        <Image
          src={useCurrentuserProfile.image.png}
          alt='userImage'
          width={37}
          height={37}
          className='row-span-2'
        />
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Write a comment..."
          className='max-h-60 flex min-h-[80px] w-full rounded-md border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 text-gray-800 border-2 border-gray-300 bg-white/50 placeholder:text-gray-400 placeholder:font-medium focus-visible:border-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0'
        />
        <button
          onClick={addNewComment}
          className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 col-start-2 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 sm:text-lg sm:px-10 py-4  text-gray-700 font-medium tracking-wide"
        >
          Post
        </button>
      </div>
    </>
  )
}

export default NewCommentBox