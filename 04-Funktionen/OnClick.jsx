import React from 'react'

export default function OnClick() {
  
    function handleClick(){
        console.log("Clicked")
    }
  
  return (
    <button onClick={ handleClick }>OnClick</button>
  )
}