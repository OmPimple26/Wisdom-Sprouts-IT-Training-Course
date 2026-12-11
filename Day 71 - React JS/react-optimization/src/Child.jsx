import React from "react";
import {memo} from "react"

const Child = ({ childCount }) => {
  console.log("Child Rendering...");
  return(
    <div>
        Child: {childCount}
    </div>
  )
};

export default memo(Child);