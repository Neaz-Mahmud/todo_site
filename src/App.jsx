import Header from './header/header';
import Additem from './additem/additem';
import Allitem from './allitem/allitem';
import { useState, useEffect } from 'react';

function App() {

  const [alltodo, setAlltodo] = useState(() => {
    const saved = localStorage.getItem("listio");
    return saved ? JSON.parse(saved) : [{ todo: "Start Task", todate: "Today", id: crypto.randomUUID() }];
  });

  useEffect(() => {
    localStorage.setItem("listio", JSON.stringify(alltodo));
  }, [alltodo]);

  function handleadd(todo, todate) {
    if (todo && todate) {
      const newTodo = {
        todo: todo,
        todate: todate,
        id: crypto.randomUUID() // Added parentheses here
      };

      setAlltodo((prevItems) => [...prevItems, newTodo]);
    }
  }
  function deleteitem(id) {
    let nowarr = [];

    alltodo.map(function (item) {
      nowarr.push(item);
    });
    let pp = nowarr.filter(function (item) {
      return item.id != id;
    });

    setAlltodo(() => pp);
  }
  return (
    <>
      <center>
        <Header />
        <Additem handleadd={handleadd} />
        <Allitem alltodo={alltodo} deleteitem={deleteitem} />
      </center>
    </>
  );
}

export default App;