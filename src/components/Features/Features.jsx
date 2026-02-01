import { useOutletContext } from "react-router-dom";
import CamperFeatures from "../CamperFeatures/CamperFeatures";
import { formatUnit } from "../Utils/Utils";
import css from "./Features.module.css";

const Features = () => {
  const camper = useOutletContext();
  const { form, length, width, height, tank, consumption } = camper;
  const details = [
    ["Form", form],
    ["Length", formatUnit(length)],
    ["Width", formatUnit(width)],
    ["Height", formatUnit(height)],
    ["Tank", formatUnit(tank)],
    ["Consumption", formatUnit(consumption)],
  ];

  return (
    <div className={css.features_container}>
      <CamperFeatures camper={camper} />
      <div className={css.vehicle_det_wrapper}>
        <h3 className={css.features_det_title}>Vehicle details</h3>
        <ul className={css.features_list}>
          {details.map(([label, value]) => (
            <li key={label} className={css.features_item}>
              <p className={css.features_item_text}>{label}</p>
              <p className={css.features_item_text}>{value}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Features;
