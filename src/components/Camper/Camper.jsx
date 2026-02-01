import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../../redux/favorites/slice";
import { selectIsFavorite } from "../../redux/favorites/selectors";
import { formatPrice } from '../Utils/Utils';
import CamperFeatures from '../CamperFeatures/CamperFeatures';
import css from './Camper.module.css';

const Camper = ({camper}) => {
  const {id, gallery, name, price, rating, reviews, location, description} = camper;
  const loc = useLocation();
  const dispatch = useDispatch();
  const isFav = useSelector((state) => selectIsFavorite(state, id));
  
  // console.log('CAMPER',camper)

  return (
    <div className={css.camper_cart_wrapper}>
      <img
        className={css.camper_photo}
        src={gallery[0].thumb}
        alt="Camper photo"
        width={292}
        height={320}
      />
      <div className={css.camper_item}>
        <h2 className={css.camper_title}>
          <span className={css.camper_name}>{name}</span>
          <span className={css.camper_name}>€{formatPrice(price)}
          <button
            className={css.heart_button}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dispatch(toggleFavorite(id));
            }}
            aria-pressed={isFav}
            aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
          >
            <svg className={isFav ? css.heartActive : css.heart} width={25} height={24}>
              <use href="/camp.svg#icon-heart"></use>
            </svg>
          </button>
          </span>
        </h2>
        <div className={css.metaRow}>
          <div className={css.metaGroup}>
            <svg className={css.camper_icon_star} width={20} height={20}>
              <use href="/camp.svg#icon-star" />
            </svg>
            <span className={css.rating_value}>{rating}</span>
            <button type="button" className={css.reviewsLink}>
              ({reviews.length} Reviews)
            </button>
          </div>
          <div className={css.metaGroup}>
            <svg className={css.camper_icon} width={20} height={20}>
              <use href="/camp.svg#icon-map" />
            </svg>
            <span className={css.locationText}>{location}</span>
          </div>
        </div>
        <p className={css.camper_descr}>{description}</p>
        <CamperFeatures camper={camper} />
        <Link
          className={css.camper_button}
          to={`/catalog/${id}`}
          state={{ from: loc }}
        >
          Show more
        </Link>
      </div>
    </div>
  );
};

export default Camper;