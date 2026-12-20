
import style from "./demo.module.css"


const Card = ({ product }) => {
  const finalPrice = (
    product.price *
    (1 - product.discountPercentage / 100)
  ).toFixed(2);

  return (
    <div className={style.card}>
      <img className={style.img} src={product.thumbnail} alt={product.title} />

      <div className={style.info}>
        <span className={style.brand}>{product.brand}</span>
        <h3 className={style.title}>{product.title}</h3>

        <div className={style.priceRow}>
          <span className={style.price}>${finalPrice}</span>
          <span className={style.oldPrice}>${product.price}</span>
          <span className={style.discount}>
            -{Math.round(product.discountPercentage)}%
          </span>
        </div>

        <div className={style.meta}>
          <span>⭐ {product.rating}</span>
          <span className={style.status}>{product.availabilityStatus}</span>
        </div>

        <div className={style.tags}>
          {product.tags?.map((tag) => (
            <span key={tag} className={style.tag}>{tag}</span>
          ))}
        </div>

        <button className={style.btn}>Add to cart</button>
      </div>
    </div>
  );
};

export default Card;
