import Items from "../item/item";
import style from './allitem.module.css'
function Allitem({ alltodo ,deleteitem }) {


    return (
        <>
            <div className={style["container"]}>


                {

                    alltodo.map((item, index) =>
                        <Items key={index} ies={item} deleteitem={deleteitem} />
                    )

                }
            </div>

        </>

    );

}

export default Allitem