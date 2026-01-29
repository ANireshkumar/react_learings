import React, { useEffect, useState } from 'react'

const UseEffect = () => {
    const [react, setReact] = useState({
      like: 0,
      dislike:0
    });

  return (
    <>
    <p>This is multiple states example</p>
    <p> </p>
 <button onClick={() => setReact({...react, like: react.like + 1})}> <span className="material-symbols-outlined">
thumb_up
</span> {react.like}</button>
  <button onClick={() => setReact({...react, dislike: react.dislike + 1})}> <span className="material-symbols-outlined">
thumb_down
</span> {react.dislike}</button>
    </>
  )
}

export default UseEffect
