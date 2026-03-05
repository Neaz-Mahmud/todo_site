import { useContext } from "react";
import style from "./item.module.css";
import { Contextapi1 } from "../store/contextapi1";

function Items({ ies }) {
  const { alltodo, handleadd, deleteitem } = useContext(Contextapi1);
  return (
    <>
      <div className={style["todo"]}>{ies.todo}</div>
      <div className={style["todate"]}>{ies.todate}</div>

      <button onClick={() => deleteitem(ies.id)} className={style["delete"]}>
        DELETE
      </button>
    </>
  );
}

export default Items;
