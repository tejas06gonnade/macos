import React from 'react'
import { Rnd } from 'react-rnd'
import "./window.css"

const MacWindow = ({children, width="30vw", height="40vh", windowName, setWindowsState}) => {
  return (
    <Rnd
        default={{
            width: width,
            height: height,
            x:200,
            y:100
        }}
    >
        <div className="window">
            <div className="nav">
                <div className="dots">
                    <div onClick={()=> setWindowsState(state =>({...state,[windowName]:false}))} className="dot red"></div>
                    <div className="dot green"></div>
                    <div className="dot yellow"></div>
                </div>
                <div className="title">
                    <p>tejasgonnade - zsh</p>
                </div>
            </div>
            <div className="main-content">
                {children}
            </div>
        </div>
    </Rnd>
  )
}

export default MacWindow
