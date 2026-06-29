import React, { useState, useEffect } from 'react'
import Dock from './Components/Dock'
import "./app.css"
import Nav from './Components/Nav'
import Github from './Components/windows/Github'
import Note from './Components/windows/Note'
import Resume from './Components/windows/Resume'
import Spotify from './Components/windows/Spotify'
import Cli from './Components/windows/Cli'

const App = () => {

  const wallpapers = [
    "/wallpaper1.jpg",
    "/wallpaper2.jpg",
    "/wallpaper3.jpg",
    "/wallpaper4.jpg",
    "/wallpaper5.jpg",
    "/wallpaper6.jpg",
  ]

  const [currentWallpaper, setCurrentWallpaper] = useState(1)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWallpaper((prev) => (prev + 1) % wallpapers.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const [windowsState, setWindowsState] = useState({
    github: false,
    note: false,
    resume: false,
    spotify: false,
    cli: false
  })

  return (
    <main 
      style={{
        backgroundImage: `url(${wallpapers[currentWallpaper]})`
      }}
    >
      <Nav windowsState={windowsState} setWindowsState={setWindowsState} />
      <Dock windowsState={windowsState} setWindowsState={setWindowsState} />

      { windowsState.github && <Github windowName="github" setWindowsState={setWindowsState}/>}
      { windowsState.note && <Note windowName="note" setWindowsState={setWindowsState}/>}
      { windowsState.resume && <Resume windowName="resume" setWindowsState={setWindowsState}/>}
      { windowsState.spotify && <Spotify windowName="spotify" setWindowsState={setWindowsState}/>}
      { windowsState.cli && <Cli windowName="cli" setWindowsState={setWindowsState}/>}

      
    </main>
  )
}

export default App
