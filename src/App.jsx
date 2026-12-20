import { Route, Routes } from "react-router"
import Home from "./components/down/home"
import Trending from "./components/down/trending"
import Search from "./components/down/search"
import Top from "./components/top/top"
import style from "./styles/home.module.css"

const App = () => {
  return (
    <div className={style.home}>
      <Top className={style.top} />

      <main className={style.down}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trending" element={<Trending />} />
          <Route path="/search" element={<Search />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
