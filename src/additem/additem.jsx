
import style from './additem.module.css'

function Additem() {

    return (
        <>

            <div className={style["conatiner"]}>

                <input className={style["todo"]} placeholder="Enter Your to do here" type="text" />


               
                    <input className={style["date"]} type="date" />
              

               
                    <button className={style["button"]}>ADD</button>
               

            </div>

        </>



    );

}

export default Additem;