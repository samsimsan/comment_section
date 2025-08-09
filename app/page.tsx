"use client";

import DisplayComments from "@/components/displayComments";
import NewCommentBox from "@/components/newCommentBox";
import { DataContextProvider } from "@/providers/dataContext";


export default function Home() {

  return (
    <DataContextProvider>
      <div className="mt-24 mx-8 md:mx-auto md:w-1/2 max-sm:mx-4  mb-8">
        {/* new comment UI */}
        <NewCommentBox />
        {/* present all comments */}
        <DisplayComments />
      </div>
    </DataContextProvider>
  );
}
