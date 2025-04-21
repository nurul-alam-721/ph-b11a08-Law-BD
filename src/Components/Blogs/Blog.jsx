import React from "react";
import './blog.css'

const Blog = ({ ques }) => {
  const { question, answer, date } = ques;
  return (
    <div class="shadow-xl border mulish-font bg-slate-200 text-black my-6 p-4 rounded-xl">
      <div class="font-semibold">
        {question}
      </div>
    <p className="text-green-500 font-bold mt-2">Answer:</p>{answer}
      <div>{date}</div>
    </div>
  );
};

export default Blog;
