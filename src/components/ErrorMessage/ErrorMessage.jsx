import css from "./ErrorMessage.module.css";

export default function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div className={css.error} role="alert">
      {message}
    </div>
  );
}
