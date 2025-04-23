import React from "react";

const Blog = ({ ques }) => {
  const { question, answer, date } = ques;
  return (
    <div class="shadow-xl border mulish-font p-4 bg-slate-200 text-black my-8 rounded-xl">
      <div class="font-semibold">
        {question}
      </div>
    <p className="text-green-500 font-bold mt-2">Answer:</p>{answer}
      <div className="border-t my-2 border-dashed">Date: {date}</div>
    </div>
  );
};

export default Blog;
