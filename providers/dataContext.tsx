import { createContext, Dispatch, SetStateAction, ReactNode, useRef, RefObject } from "react";

import { useState } from 'react';
import data from '../public/data.json';

type UserProfile = {
    image: { png: string; webp: string };
    username: string;
};

export type Reply = {
    id: string;
    content: string;
    createdAt: string;
    score: number;
    replyingTo: string;
    user: UserProfile
}

export type Comment = {
    id: string;
    content: string;
    createdAt: string;
    score: number;
    user: {
        image: {
            png: string;
            webp: string;
        };
        username: string;
    };
    replies: Reply[];
};

type DataContextType = {
    useCurrentuserProfile: UserProfile;
    setUseCurrentuserProfile: Dispatch<SetStateAction<UserProfile>>;
    Allcomments: Comment[];
    setAllcomments: Dispatch<SetStateAction<Comment[]>>;
    commentCount: RefObject<number>;
};

export const DataContext = createContext<DataContextType | undefined>(undefined);


export const DataContextProvider = ({ children }: { children: ReactNode }) => {

    const [useCurrentuserProfile, setUseCurrentuserProfile] = useState(data.currentUser);
    const [Allcomments, setAllcomments] = useState(data.comments);;
    const commentCount = useRef(data.totalComments);

    return (
        <DataContext.Provider value={{ commentCount, useCurrentuserProfile, setUseCurrentuserProfile, Allcomments, setAllcomments }}>
            {children}
        </DataContext.Provider>
    )
}