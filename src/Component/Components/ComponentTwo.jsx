import React, { useContext } from "react";
import UserContext from "../UserContext/UserContext";
export default function ComponentTwo() {
  const user = useContext(UserContext);
  return (
    <div>
      <p>Name:{user.name}</p>
    </div>
  );
}
