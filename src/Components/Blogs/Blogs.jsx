import React from "react";
import { useLoaderData } from "react-router";
import Blog from "./Blog";

const Blogs = () => {
  const questions = useLoaderData();
  return (
    <div className="py-4">
      <div className="text-center space-y-2">
        <h3 className="text-black font-bold text-3xl">Blogs</h3>
        <small className="text-gray-500">
          Let's explore some basic concept that will make you a good developer
        </small>
      </div>
      {questions.map((ques) => (
        <Blog key={ques.id} ques={ques}></Blog>
      ))}
    </div>
  );
};

export default Blogs;
