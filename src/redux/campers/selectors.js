import { createSelector } from "@reduxjs/toolkit";
import { selectAppliedFilters } from "../filters/selectors";

export const selectCampers = (state) => state.campers.items;

export const selectCampersCount = (state) => state.campers.items.length;

export const selectCamperCurrent = (state) => state.campers.current;

export const selectCamperLoading = (state) => state.campers.loading;

export const selectCamperError = (state) => state.campers.error;

export const selectCitiesForInput = createSelector(
  [selectCampers],
  (campers) => {
    if (!campers?.length) return [];
    return [...new Set(campers.map((c) => c.location).filter(Boolean))].sort(
      (a, b) => a.localeCompare(b),
    );
  },
);

export const selectFilteredCampers = createSelector(
  [selectCampers, selectAppliedFilters],
  (campers, filters) => {
    if (!campers?.length) return [];

    const q = filters.location.trim().toLowerCase();

    const activeEquip = Object.entries(filters.equipment)
      .filter(([, v]) => v)
      .map(([k]) => k);

    return campers.filter((c) => {
      // location
      if (
        q &&
        !String(c.location || "")
          .toLowerCase()
          .includes(q)
      )
        return false;

      // vehicle type (radio)
      if (filters.vehicleType && c.form !== filters.vehicleType) return false;

      // equipment (checkbox)
      for (const key of activeEquip) {
        if (key === "automatic") {
          if (c.transmission !== "automatic") return false;
        } else {
          if (!c[key]) return false; // AC/TV/bathroom/kitchen/...
        }
      }

      return true;
    });
  },
);
