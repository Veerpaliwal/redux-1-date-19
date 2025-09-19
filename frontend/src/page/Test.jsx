// import area
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setName } from "../redux/store";

 function App() {
  // hook area
     const name = useSelector((state) => state.user.name);
     const dispatch = useDispatch();
     
 // function definaction area
      const handleChangeName = () => {
    dispatch(setName("Chitransh")); 
  };    

 // return statement
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
          <h1>Welcome, {name} </h1>
          <button className="btn btn-success" onClick={handleChangeName}>change name</button>
    </div>
  );
}

// export area
export default App;