import { Route,Routes } from "react-router"
import Home from "./components/home"
const App = () => {


  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>
    </Routes>
  )
}

export default App
