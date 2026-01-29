import { useState } from "react"

const Countall = () => {
  const [count, setCount] = useState(0);

  return (
    <>
    <p>This is increace and decrease count</p>
    <p>Count : {count}</p>
    <button onClick={() => setCount(count + 1)}>Increace</button>
    <button onClick={() => setCount(0)}>Reset</button>
    <button onClick={() => setCount(count - 1)}>Decrease</button>

    </>
  )
}

export default Countall