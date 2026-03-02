
import style from './item.module.css'

function Items(props) {

    return (

        <>

            <div className={style["todo"]}>
                {props.ies.todo}
            </div>
            <div className={style["todate"]}>
                {props.ies.todate}
            </div>

            <button onClick={()=> props.deleteitem(props.ies.id)} className={style["delete"]}>DELETE</button>


        </>
    )



}

export default Items