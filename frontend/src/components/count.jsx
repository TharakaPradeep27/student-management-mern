import { useState } from "react";

function Count(){
    const [count , setCount] = useState(0)

    return(
        <div>
            <h2>count:{count}</h2>
            <button onClick={()=>{setCount(count + 1)}}>increase</button>
        </div>
    );
}export default Count;