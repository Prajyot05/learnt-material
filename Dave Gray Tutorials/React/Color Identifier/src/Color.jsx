import React from 'react'
import "./Color.css"

function Color({ color }) {
  return (
    <section
        className='square'
        style={{backgroundColor: color}}
    >
        <p>{color ? color : "Empty Value"}</p>
    </section>
  )
}

Color.defaultProps = {
    color: "Empty Color Value"
}

export default Color