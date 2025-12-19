import React from 'react'
import './Overlay.css'

export default function Overlay() {
  return (
    <div className="overlay">
      
      {/* Top Left: Identity */}
      <div className="header">
        <h1 className="title">Rutuparn Kulkarni</h1>
        <div className="subtitle">Exploration . Creation</div>
      </div>

      {/* Bottom Left: The Menu (Hidden for now) */}
      {/* <div className="menu"></div> */}

      {/* Bottom Right: Version/Footer */}
      <div className="footer">
        v1.0.0 // Ready Player One
      </div>

    </div>
  )
}
