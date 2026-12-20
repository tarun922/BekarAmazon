import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHome } from "../../features/slice/homeSlice";
import { fetchCatogory } from "../../features/slice/catogorySlice";
import Carsol from "../carsol/carsol";
import DemoCarsol from "./demo/democarsol";
import style from "./down.module.css"
const Home = () => {

  const {data, loading, error} = useSelector((state) => state.home);
  const { data: smartphones, loading: loadingSmart, error: errorSmart } =
    useSelector((state) => state.catogory);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchHome())
    dispatch(fetchCatogory())
  },[dispatch])
  return (
    <div className={style.page}>
      <div className={style.branding}>
        <div> Le Jao Sab Free me </div>
        <div> Har mall 200 rupe le jao le jao </div>
      </div>
      <div className={style.carsol}>
        {loading&&<div>loadingg</div>}
        {!loading&&<Carsol data={data} />}
      </div>
      <div className={style.smartphone}>
        <div>Smart phones</div>
        {loadingSmart && <div>loadingg</div>}
        {errorSmart && <div>Something went wrong</div>}
        {!loadingSmart && !errorSmart && <DemoCarsol data={smartphones} />}
      </div>
      <div className={style.beauty}>
        <div>Beauty products</div>
      </div>
      <div className={style.allproduct}>
        <div>All products</div>
      </div>
    </div>

  )
}

export default Home;
