import { useRef } from "react";


const UseRef = () => {
    const inputRef = useRef(null);
    const handleSubmint = () =>{
        console.log (inputRef.current.value);
    }
  return (
    <>
    <input type="text" ref={inputRef} />
    <button onClick = {handleSubmint}>Submit</button>
    </>
  )
}
export default UseRef