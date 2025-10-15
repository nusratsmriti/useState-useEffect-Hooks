import React, { useEffect, useState } from "react";
import Card from "../Card/Card";

export default function Cards() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("./Preson.json")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h1 className="text-3xl text-center font-extrabold my-10">Dynamic User Card with useState & useEffect in React</h1>
      <div className="mx-3 lg:mx-8 grid grid-cols-1 gap-10 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-3">
        {users.map((user) => (
          <Card key={user.id} user={user}></Card>
        ))}
      </div>
    </div>
  );
}
