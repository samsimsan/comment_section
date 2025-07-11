"use client";

import useComments from "@/hooks/useComments";
import { DataContext } from "@/providers/dataContext";
import React, { useContext } from "react";
import CommentContainer from "./commentContainer";

const DisplayComments = () => {

    const context = useContext(DataContext);
    if (!context) {
        throw new Error("NewCommentBox must be used within a DataContextProvider");
    };

    const { Allcomments } = context;

    return (
        <div className="px-4 grid gap-4">
            {Allcomments.map((comment) => (
                <React.Fragment key={comment.id}>
                    <CommentContainer comment={comment} reply={false}/>
                    {/* <div> */}
                        {comment.replies && comment.replies.length > 0 && comment.replies.map((reply) => (
                            <CommentContainer key={reply.id} comment={reply} reply={true} />
                        ))}
                    {/* </div> */}
                </React.Fragment>
            ))}
        </div>

    )
}

export default DisplayComments