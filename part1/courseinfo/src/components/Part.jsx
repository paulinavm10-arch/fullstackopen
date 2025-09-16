import React from "react";

const Part = ({ courseinfo }) => {
  console.log({ courseinfo });

  return (
    <div>
      {courseinfo.map((part, index) => (
        <p key={index}>
          {part.name} -- {part.exercises}
        </p>
      ))}
    </div>
  );
};

export default Part;
