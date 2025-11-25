import React from 'react'
import './Buttonbox.css'

const Buttonbox = ({children}) => {
  return (
    <div className='buttonBox'>
      {children}
    </div>
  )
}

export default Buttonbox
