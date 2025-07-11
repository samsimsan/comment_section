"use client";

import DisplayComments from "@/components/displayComments";
import NewCommentBox from "@/components/newCommentBox";
import { DataContextProvider } from "@/providers/dataContext";


export default function Home() {

  return (
    <DataContextProvider>
      <div className="flex flex-col items-center justify-center max-w-3xl mx-auto">
        {/* new comment UI */}
        <NewCommentBox />
        {/* present all comments */}
        <DisplayComments />

      </div>
    </DataContextProvider>
  );
}
