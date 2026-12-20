import { useRef } from "react";
import Card from "./democard";
import style from "./demo.module.css";

const DemoCarousel = ({ data }) => {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 300, behavior: "smooth" });
  };

  if (!data?.length) return null;

  return (
    <div className={style.carousel}>
      <button
        className={`${style.arrow} ${style.arrowLeft}`}
        onClick={() => scroll(-1)}
        aria-label="Previous"
      >
        ‹
      </button>

      <div className={style.DemoCarsol} ref={trackRef}>
        {data.map((p) => (
          <Card key={p.id} product={p} />
        ))}
      </div>

      <button
        className={`${style.arrow} ${style.arrowRight}`}
        onClick={() => scroll(1)}
        aria-label="Next"
      >
        ›
      </button>
    </div>
  );
};

export default DemoCarousel;
