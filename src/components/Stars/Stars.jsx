import css from "./Stars.module.css";

export default function Stars({ rating = 0, max = 5 }) {
  const safe = Math.max(0, Math.min(max, Number(rating) || 0));

  return (
    <div className={css.stars} aria-label={`Rating: ${safe} of ${max}`}>
      {Array.from({ length: max }, (_, i) => {
        const filled = i < safe;
        return (
          <svg
            key={i}
            className={`${css.star} ${filled ? css.filled : css.empty}`}
            width="16"
            height="16"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <use href={`/camp.svg#icon-star`} />
          </svg>
        );
      })}
    </div>
  );
}
