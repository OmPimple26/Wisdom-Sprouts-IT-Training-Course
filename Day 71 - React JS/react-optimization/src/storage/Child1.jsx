import React, { memo, useState } from "react";

const Child1 = () => {
  const [state, setState] = useState(localStorage.getItem("students"));

  localStorage.e;

  function Remove() {
    localStorage.removeItem("students");
  }

  return (
    <div>
      Child1
      <button onClick={Remove}>Delete</button>
    </div>
  );
};

export default memo(Child1);
