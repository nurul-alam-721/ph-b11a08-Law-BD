import React from "react";

const Blog = ({ ques }) => {
  const { question, answer, date } = ques;
  return (
   <div>
       <div class="shadow-xl border mulish-font p-4 bg-slate-100 text-black my-8 rounded-xl">
      <div class="font-semibold border-b pb-4 border-dotted">
        {question}
      </div>
      <p className="text-green-500 font-bold mt-4">Answer:</p>{answer}
      <div className="border-t my-2 border-dotted">Date: {date}</div>
    </div>
   </div>
  );
};

export default Blog;
