import React, {useState} from 'react'

const Text = () => {
    const[state,setState]= useState(false)

  return (
    <div>
        <button onClick={()=> setState(!state)}>
            {state ? '' : 'Показать'}
            {state && <p>Hello React</p>}
        </button>
    </div>
  )
}

export default Text