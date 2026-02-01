import css from "./CamperFeatures.module.css";

const Icon = ({ name, size = 20 }) => (
  <svg className={css.icon} width={size} height={size} aria-hidden="true">
    <use href={`/camp.svg#${name}`} />
  </svg>
);

const CamperFeatures = ({ camper }) => {
  const {
    transmission,
    engine,
    kitchen,
    AC,
    bathroom,
    refrigerator,
    microwave,
    gas,
    water,
    TV,
    radio,
  } = camper;

  const items = [
    {
      show: transmission === "automatic",
      icon: "icon-diagram",
      label: "Automatic",
    },
    { show: engine === "petrol", icon: "icon-fuel", label: "Petrol" },
    { show: kitchen, icon: "icon-cup", label: "Kitchen" },
    { show: AC, icon: "icon-wind", label: "AC" },
    { show: bathroom, icon: "icon-shower", label: "Bathroom" },
    { show: refrigerator, icon: "icon-fridge", label: "Refrigerator" },
    { show: microwave, icon: "icon-microwave", label: "Microwave" },
    { show: gas, icon: "icon-gas", label: "Gas" },
    { show: water, icon: "icon-water", label: "Water" },
    { show: TV, icon: "icon-tv", label: "TV" },
    { show: radio, icon: "icon-radios", label: "Radio" },
  ].filter((i) => i.show);

  return (
    <div className={css.items_wrapper}>
      {items.map((item) => (
        <p key={item.label} className={css.item_param}>
          <Icon name={item.icon} />
          {item.label}
        </p>
      ))}
    </div>
  );
};

export default CamperFeatures;
