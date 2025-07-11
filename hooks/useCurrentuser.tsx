// this hook is used to fetch the curent user details from the data.json file. it will then store it as a hook/state

"use client";

import { useState } from 'react';
import data from '../public/data.json';

const useCurrentuser = () => {
    const [useCurrentuserProfile, setUseCurrentuserProfile] = useState(data.currentUser);

    return {
        useCurrentuserProfile,
        setUseCurrentuserProfile,
    };
}


export default useCurrentuser;