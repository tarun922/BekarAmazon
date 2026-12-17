import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHome } from "../features/slice/homeSlice";
const Home = () => {
  // 1. Read data from the store using useSelector
    const {data, loading, error} = useSelector((state) => state.home);

    // 2. Get the dispatch function using useDispatch
    const dispatch = useDispatch();
  return (
    <div>
      <button onClick={() => dispatch(fetchHome())}>click</button>
      {loading && <> loading ......</>}
      {error && <p>Error: {error}</p>}
      <div>
        {JSON.stringify(data)}
      </div>
    </div>

  )
}

export default Home;
