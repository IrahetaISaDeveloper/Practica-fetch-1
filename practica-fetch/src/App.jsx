
import {BrowserRouter as Router, Routes, Route} from "react-router"

import Home from "./pages/Home"
import Nav from "./Components/Nav"
import DragonBall from "./pages/DragonBall"
import RickAndmorty from "./pages/RickAndmorty"

function App(){
  return(
    <>
      <Router>
          <Nav />
          <Routes>
              <Route path="/" element={<Home/>}/>
              <Route path="/dragon" element={<DragonBall />}/> 
              <Route path="/rickAndMorty" element={<RickAndmorty />}/>
            </Routes>
      </Router>
    </>
  );
}

export default App;