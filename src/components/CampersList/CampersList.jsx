import Camper from "../Camper/Camper";
import css from "./CampersList.module.css";

const CampersList = ({ items }) => {
  return (
    <>
      <ul className={css.campers_list}>
        {items.map((camper) => (
          <li key={camper.id}>
            <Camper camper={camper} />
          </li>
        ))}
      </ul>
    </>
  );
};

export default CampersList;
