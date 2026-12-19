import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHome } from "../features/slice/homeSlice";
import Carsol from "./carsol/carsol";
const Home = () => {
  // 1. Read data from the store using useSelector
    const {data, loading, error} = useSelector((state) => state.home);

    // 2. Get the dispatch function using useDispatch
    
  const dispatch = useDispatch();
  
  useEffect(() => {
    dispatch(fetchHome())
  },[dispatch])
  return (
    <div>

      <button onClick={() => dispatch(fetchHome())}>click</button>
      {loading && <> loading ......</>}
      {error && <p>Error: {error}</p>}
      <div>
        {!loading&&<Carsol data={data} ></Carsol>}
      </div>
    </div>

  )
}

export default Home;
