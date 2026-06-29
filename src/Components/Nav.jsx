import React, { useState } from 'react'
import "./nav.css"
import DateTime from './DateTime'
import Terminal from 'react-console-emulator'
import cli from "../Components/windows/Cli"
import MacWindow from './windows/MacWindow'

const Nav = ({windowsState, setWindowsState}) => {

  return (
    <nav>
        <div className="left">
            <div className="apple-icon">
                <img src="/navbar-icons/apple.svg" alt="" />
            </div>
            <div className="nav-item">
                <p>Tejas Gonnade</p>
            </div>
            <div onClick={()=>{setWindowsState(state => ({ ...state, resume:true })) }} 
            className="nav-item">
                <p>File</p>
            </div>
            <div className="nav-item">
                <p>Window</p>
            </div>
            <div onClick={()=>{setWindowsState(state => ({ ...state, cli:true })) }}
            className="nav-item ">
                <p>Terminal</p>
            </div>
            <div className="nav-item">
                <p >Help</p>
            </div>
            
        </div>
        <div className="right">
            <div className="nav-icons 1">
                <img src="/navbar-icons/wifi.svg" alt="" />
            </div>
            <div className="nav-icons 2">
                <img src="/navbar-icons/volume.png" alt=""  width='17px' height='17px '/>
            </div>
            <div className="nav-icons 3">
                <img src="/navbar-icons/battery.gif" alt=""  width='17px' height='17px '/>
            </div>
            <div className="nav-item">
                <DateTime/>
            </div>
            <div className="nav-icons 4">
                <img src="/navbar-icons/search.png" alt=""  width='22px' height='22px'/>
            </div>
        </div>
    </nav>
  )
}

export default Nav
