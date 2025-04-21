import React from 'react';
import { useLoaderData } from 'react-router';
import Blog from './Blog';

const Blogs = () => {
    const questions = useLoaderData();
    return (
        <div>
           {
            questions.map(ques=> <Blog key={ques.id} ques={ques}></Blog>)
           }
        </div>
    );
};

export default Blogs;