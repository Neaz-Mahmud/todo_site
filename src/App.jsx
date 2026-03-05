import Header from "./header/header";
import Additem from "./additem/additem";
import Allitem from "./allitem/allitem";
import { useState, useEffect } from "react";
import Createcontextrovider, { Contextapi1 } from "./store/contextapi1";

function App() {
  return (
    <>
      <Createcontextrovider>
        <center>
          <Header />
          <Additem />
          <Allitem />
        </center>
      </Createcontextrovider>
    </>
  );
}

export default App;
