import React,{useState} from 'react'

const Count = () => {
    const  [liked,setLiked]= useState(false)
    const [count, setCount]=useState(15)

    const like=() => {
        if (liked){
            setCount(count -1)
        }else {
            setCount(count -1)
        }
        setLiked(!liked)
    }

  return (
    <div>
        <button onClick={like}
           style={{
        backgroundColor: liked ? '#ffcccc' : '#f0f0f0',
        border: '1px solid #ccc',
        padding: '10px 20px',
        borderRadius: '20px',
        cursor: 'pointer',
        fontSize: '16px'
      }}
    >
      {liked ? '-' : '+'} {count}
        </button>
    </div>
  )
}

export default Count