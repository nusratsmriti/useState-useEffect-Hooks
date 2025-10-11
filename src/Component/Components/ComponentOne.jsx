import React from 'react'
import UserContext from '../UserContext/UserContext';
import ComponentTwo from './ComponentTwo'
export default function ComponentOne() {
  const user =  {
    name: "Alice",
    age: 28,
    email: "alice@example.com",
    isActive: true,
  };
  return (
    <div>
      <UserContext.Provider value={user}>
        <ComponentTwo></ComponentTwo>
      </UserContext.Provider>
      
    </div>
  )
}
