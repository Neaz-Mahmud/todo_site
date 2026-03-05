import { useContext } from "react";
import Items from "../item/item";
import style from "./allitem.module.css";
import { Contextapi1 } from "../store/contextapi1";
function Allitem() {
  const { alltodo, handleadd, deleteitem } = useContext(Contextapi1);

  return (
    <>
      <div className={style["container"]}>
        {alltodo.map((item, index) => (
          <Items key={index} ies={item} />
        ))}
      </div>
    </>
  );
}

export default Allitem;
