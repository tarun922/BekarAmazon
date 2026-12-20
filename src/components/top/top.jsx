import { useNavigate } from "react-router";
import style from "./top.module.css"
const  Top = () => {
  const navigate = useNavigate();

    return(
      <div className={style.navbar}>
        <div className={style.left}>
          <div className={style.logo}>
            <button className={style.logobtn}  onClick={()=>{navigate("/")}}>
              BekarAmazon
            </button>
          </div>
        </div>
        <div className={style.right}>
          <div className={style.home}>
            <button className={style.btn} onClick={()=>{navigate("/")}}>
              Home
            </button>
          </div>
          <div className={style.trending}>
            <button className={style.btn} onClick={()=>{navigate("/trending")}}>
              Trending
            </button>
          </div>
          <div className={style.search}>
            <button className={style.btn} onClick={()=>{navigate("/search")}}>
              Search
            </button>
          </div>
        </div>
        </div>
    )
};

export default Top
