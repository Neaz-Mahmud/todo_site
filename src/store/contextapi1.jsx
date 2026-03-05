import { createContext, useReducer, useState } from "react";

export const Contextapi1 = createContext();

function reducer1(currstate, action) {
  let newstate = [];
  if (action.type === "ADD") {
    newstate = [...currstate, action.payload];
  } else if (action.type === "REMOVE") {
    newstate = currstate.filter((item) => item.id != action.payload.id);
  }

  return newstate;
}

function Createcontextrovider({ children }) {
  const [alltodo, dispatch] = useReducer(reducer1, []);

  function handleadd(todo, todate) {
    if (todo && todate) {
      const action = {
        type: "ADD",
        payload: {
          todo,
          todate,
        },
      };
      dispatch(action);
    }
  }
  function deleteitem(id) {
    const action = {
      type: "REMOVE",
      payload: {
        id: id,
      },
    };
    dispatch(action);
  }

  return (
    <Contextapi1.Provider
      value={{
        alltodo,
        handleadd,
        deleteitem,
      }}
    >
      {children}
    </Contextapi1.Provider>
  );
}

export default Createcontextrovider;
