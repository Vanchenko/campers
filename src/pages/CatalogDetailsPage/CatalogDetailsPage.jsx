import { useParams, Outlet, NavLink } from "react-router-dom";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCamperCurrent,
  selectCamperLoading,
  selectCamperError,
} from "../../redux/campers/selectors";
import { fetchCamperById } from "../../redux/campers/operations";
import { formatPrice } from "../../components/Utils/Utils";
import ContactForm from "../../components/OrderForm/OrderForm";
import LoaderRing from "../../components/LoaderRing/LoaderRing";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import clsx from "clsx";
import css from "./CatalogDetailsPage.module.css";

const buildLinkClass = ({ isActive }) => {
  return clsx(css.linksTabDetail, isActive && css.active);
};

const CatalogDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCamperById(id));
  }, [dispatch, id]);

  const camper = useSelector(selectCamperCurrent);
  const isLoading = useSelector(selectCamperLoading);
  const error = useSelector(selectCamperError);

  if (isLoading) return <LoaderRing />;
  if (error) return <ErrorMessage message={error} />;
  if (!camper) return <ErrorMessage message="Camper not found" />;

  const { gallery, name, price, rating, reviews, location, description } =
    camper;

  return (
    <>
      <div className={css.camper_cart_wrapper}>
        <p className={css.camper_name}>{name}</p>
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
        <p className={css.camper_name}>€{formatPrice(price)}</p>
        <ul className={css.camper_gallery_list}>
          {gallery.map((photo) => (
            <li key={photo.original}>
              <img
                className={css.camper_photo}
                src={photo.original}
                alt="Camper photo"
                width={292}
                height={312}
              />
            </li>
          ))}
        </ul>
        <p>{description}</p>
      </div>
      <ul className={css.listLinks}>
        <li>
          <NavLink
            end
            className={buildLinkClass}
            to="."
          >
            Features
          </NavLink>
        </li>
        <li>
          <NavLink
            className={buildLinkClass}
            to="reviews"
          >
            Reviews
          </NavLink>
        </li>
      </ul>
      <div className={css.bottom_wrapper}>
        <Outlet context={camper} />
        <ContactForm />
      </div>
    </>
  );
};

export default CatalogDetailsPage;
