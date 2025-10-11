import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import ComponentOne from "./Component/Components/ComponentOne";

function App() {
  const [students, setStudents] = useState([]);
  useEffect(() => {
    fetch("/items.json")
      .then((res) => res.json())
      .then((data) => setStudents(data))
    .catch(error=>console.error(error))
  }, []);
  console.log(students);
  return (
    <>
      <ComponentOne></ComponentOne>
    </>
  );
}

export default App;
