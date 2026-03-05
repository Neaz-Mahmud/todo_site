import { useContext, useState } from "react";
import style from "./additem.module.css";
import { Contextapi1 } from "../store/contextapi1";

function Additem() {
  const [todoName, setTodoName] = useState("");
  const [todoDate, setTodoDate] = useState("");

  const { alltodo, handleadd, deleteitem } = useContext(Contextapi1);

  const onAddClick = () => {
    handleadd(todoName, todoDate);
    setTodoName("");
    setTodoDate("");
  };

  return (
    <div className={style["conatiner"]}>
      <input
        className={style["todo"]}
        placeholder="Enter Your to do here"
        type="text"
        value={todoName}
        onChange={(e) => setTodoName(e.target.value)}
      />

      <input
        className={style["date"]}
        type="date"
        value={todoDate}
        onChange={(e) => setTodoDate(e.target.value)}
      />

      <button onClick={onAddClick} className={style["button"]}>
        ADD
      </button>
    </div>
  );
}

export default Additem;
