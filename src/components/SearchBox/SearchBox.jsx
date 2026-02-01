import { useSelector, useDispatch } from "react-redux";
import { useState, useMemo } from "react";
import {
  setDraftLocation,
  toggleDraftEquipment,
  setDraftVehicleType,
  applyFilters,
  resetAllFilters,
} from "../../redux/filters/slice";
import { selectDraftFilters } from "../../redux/filters/selectors";
import { selectCitiesForInput } from "../../redux/campers/selectors";
import css from "./SearchBox.module.css";

// Компонент фільтрації контактів
function SearchBox() {
  const dispatch = useDispatch();
  const draft = useSelector(selectDraftFilters);
  const citiesList = useSelector(selectCitiesForInput);
  const [open, setOpen] = useState(false);

  const handleChangeLocation = (event) => {
    dispatch(setDraftLocation(event.target.value));
    setOpen(true);
  };

  const handleSelectCity = (city) => {
    dispatch(setDraftLocation(city));
    setOpen(false);
  };

  const handleVehicleClick = (value) => {
    dispatch(setDraftVehicleType(draft.vehicleType === value ? "" : value));
  };

  const filteredCities = useMemo(() => {
    const q = draft.location.toLowerCase();
    return citiesList.filter((city) => city.toLowerCase().includes(q));
  }, [citiesList, draft.location]);

  const onSubmit = (e) => {
    e.preventDefault();
    dispatch(applyFilters());
    setOpen(false);
  };

  const handleClearFilters = () => {
    dispatch(resetAllFilters());
    setOpen(false);
  };

  return (
    <form className={css.search_wrapper} onSubmit={onSubmit}>
      <label className={css.location_label}>Location</label>
      <div className={css.inputWrapper}>
        <svg className={css.icon_city_input} width={20} height={20}>
          <use href="/camp.svg#icon-map"></use>
        </svg>
        <input
          className={css.location_input}
          type="text"
          value={draft.location}
          onChange={handleChangeLocation}
          placeholder="City"
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
        />
        {open && filteredCities.length > 0 && (
          <ul className={css.dropdown}>
            {filteredCities.map((city) => (
              <li
                key={city}
                className={css.dropdown_item}
                onMouseDown={() => handleSelectCity(city)}
              >
                {city}
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className={css.filters_label}>Filters</p>
      <h3 className={css.title_veh_equip}>Vehicle equipment</h3>
      <div className={css.equip_param_wrapper}>
        <label className={css.equip_param}>
          <input
            className={css.equip_radio}
            type="checkbox"
            checked={draft.equipment.AC}
            onChange={() => dispatch(toggleDraftEquipment("AC"))}
          />
          <svg className={css.camper_icon}>
            <use href="/camp.svg#icon-wind"></use>
          </svg>
          AC
        </label>
        <label className={css.equip_param}>
          <input
            className={css.equip_radio}
            type="checkbox"
            name="transmission"
            checked={draft.equipment.automatic}
            onChange={() => dispatch(toggleDraftEquipment("automatic"))}
          />
          <svg className={css.camper_icon}>
            <use href="/camp.svg#icon-diagram"></use>
          </svg>
          Automatic
        </label>
        <label className={css.equip_param}>
          <input
            className={css.equip_radio}
            type="checkbox"
            name="kitchen"
            checked={draft.equipment.kitchen}
            onChange={() => dispatch(toggleDraftEquipment("kitchen"))}
          />
          <svg className={css.camper_icon}>
            <use href="/camp.svg#icon-cup"></use>
          </svg>
          Kitchen
        </label>
        <label className={css.equip_param}>
          <input
            className={css.equip_radio}
            type="checkbox"
            name="tv"
            checked={draft.equipment.TV}
            onChange={() => dispatch(toggleDraftEquipment("TV"))}
          />
          <svg className={css.camper_icon}>
            <use href="/camp.svg#icon-tv"></use>
          </svg>
          TV
        </label>
        <label className={css.equip_param}>
          <input
            className={css.equip_radio}
            type="checkbox"
            name="bathroom"
            checked={draft.equipment.bathroom}
            onChange={() => dispatch(toggleDraftEquipment("bathroom"))}
          />
          <svg className={css.camper_icon}>
            <use href="/camp.svg#icon-shower"></use>
          </svg>
          Bathroom
        </label>
        <label className={css.equip_param}>
          <input
            className={css.equip_radio}
            type="checkbox"
            name="refridgerator"
            checked={draft.equipment.refrigerator}
            onChange={() => dispatch(toggleDraftEquipment("refrigerator"))}
          />
          <svg className={css.camper_icon}>
            <use href="/camp.svg#icon-fridge"></use>
          </svg>
          Fridge
        </label>
        <label className={css.equip_param}>
          <input
            className={css.equip_radio}
            type="checkbox"
            name="microwave"
            checked={draft.equipment.microwave}
            onChange={() => dispatch(toggleDraftEquipment("microwave"))}
          />
          <svg className={css.camper_icon}>
            <use href="/camp.svg#icon-microwave"></use>
          </svg>
          Microwave
        </label>
        <label className={css.equip_param}>
          <input
            className={css.equip_radio}
            type="checkbox"
            name="gas"
            checked={draft.equipment.gas}
            onChange={() => dispatch(toggleDraftEquipment("gas"))}
          />
          <svg className={css.camper_icon}>
            <use href="/camp.svg#icon-gas"></use>
          </svg>
          <span className={css.card_title_fully}>Gas-stove</span>
        </label>
        <label className={css.equip_param}>
          <input
            className={css.equip_radio}
            type="checkbox"
            name="water"
            checked={draft.equipment.water}
            onChange={() => dispatch(toggleDraftEquipment("water"))}
          />
          <svg className={css.camper_icon}>
            <use href="/camp.svg#icon-water"></use>
          </svg>
          Water
        </label>
      </div>
      <h3 className={css.title_veh_equip}>Vehicle type</h3>
      <div className={css.equip_param_wrapper}>
        <label className={css.equip_param}>
          <input
            className={css.equip_radio}
            type="radio"
            name="vehicleType"
            value="panelTruck"
            checked={draft.vehicleType === "panelTruck"}
            onClick={() => handleVehicleClick("panelTruck")}
            onChange={() => {}}
          />
          <svg className={css.camper_icon}>
            <use href="/camp.svg#icon-bi_grid-1x2"></use>
          </svg>
          Van
        </label>
        <label className={css.equip_param}>
          <input
            className={css.equip_radio}
            type="radio"
            name="vehicleType"
            value="fullyIntegrated"
            checked={draft.vehicleType === "fullyIntegrated"}
            onClick={() => handleVehicleClick("fullyIntegrated")}
            onChange={() => {}}
          />
          <svg className={css.camper_icon}>
            <use href="/camp.svg#icon-bi_grid"></use>
          </svg>
          <span className={css.card_title_fully}>
            Fully <br />
            integrated
          </span>
          {/* <p>integrated</p> */}
        </label>
        <label className={css.equip_param}>
          <input
            className={css.equip_radio}
            type="radio"
            name="vehicleType"
            value="alcove"
            onClick={() => handleVehicleClick("alcove")}
            onChange={() => {}}
          />
          <svg className={css.camper_icon}>
            <use href="/camp.svg#icon-bi_grid-3x3"></use>
          </svg>
          Alcove
        </label>
      </div>
      <div className={css.buttons_wrapper}>
        <button className={css.search_button} type="submit">
          Search
        </button>
        <button
          type="button"
          className={css.clear_button}
          onClick={handleClearFilters}
        >
          Clear filters
        </button>
      </div>
    </form>
  );
}

export default SearchBox;
