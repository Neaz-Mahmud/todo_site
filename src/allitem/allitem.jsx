import Items from "../item/item";
import style from './allitem.module.css'
function Allitem() {

    let alltodo = [


        {
            todo: "college jabo",
            todate: "4/5/6"
        },

        {
            todo: "college jabo",
            todate: "4/5/6"
        },


        {
            todo: "college jabo",
            todate: "4/5/6"
        },
        {
            todo: "college jabo",
            todate: "4/5/6"
        }
    ]

    return (
        <>
            <div className={style["container"]}>


                {

                    alltodo.map((item, index) =>
                        <Items key={index} ies={item} />
                    )

                }
            </div>

        </>

    );

}

export default Allitem