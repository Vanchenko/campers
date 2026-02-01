import { useOutletContext } from "react-router-dom";
import Stars from "../Stars/Stars";
import css from "./Reviews.module.css";

const Reviews = () => {
  const camper = useOutletContext();
  const reviews = camper?.reviews ?? []; // <-- КЛЮЧЕВО

  if (!camper) return null; // или лоадер

  return (
    <ul className={css.reviews_container}>
      {reviews.map((post) => (
        <li>
          <div className={css.avatar_wrapper}>
            <div className={css.avatar}>
              {post.reviewer_name?.[0]?.toUpperCase()}
            </div>
            <div className={css.post_reviewer_wrapper}>
              <p className={css.post_reviewer}>{post.reviewer_name}</p>
              <Stars rating={post.reviewer_rating} />
            </div>
          </div>

          <p className={css.post_comment}>{post.comment}</p>
        </li>
      ))}
    </ul>
  );
};

export default Reviews;
