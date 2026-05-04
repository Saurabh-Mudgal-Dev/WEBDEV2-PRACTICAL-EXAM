import React from 'react'
import Child from './Child';

const Parent = () => {

  const name = "saurabh";
  const age = 18;

  return (
    <>
      <Child name={name} age={age} />
    </>
  )
}

export default Parent