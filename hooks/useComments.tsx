// this hook is used to fetch comments from the data.json file. it will then store it as a hook/state

"use client";

import { useState } from 'react';
import data from '../public/data.json';

const useComments = () => {
    const [Allcomments, setAllcomments] = useState(data.comments);

    return {
        Allcomments,
        setAllcomments,
    };
}


export default useComments;