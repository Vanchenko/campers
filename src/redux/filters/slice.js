import { createSlice } from "@reduxjs/toolkit";

const initialFilters = {
  location: "",
  vehicleType: "", // "panelTruck" | "fully" | "alcove" | ""
  equipment: {
    AC: false,
    TV: false,
    bathroom: false,
    kitchen: false,
    refrigerator: false,
    microwave: false,
    gas: false,
    water: false,
    automatic: false, // это не boolean поле в camper, это transmission === "automatic"
  },
};

const initialState = {
  draft: initialFilters,
  applied: initialFilters,
};

const filterSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setDraftLocation(state, action) {
      state.draft.location = action.payload;
    },
    toggleDraftEquipment(state, action) {
      const key = action.payload;
      state.draft.equipment[key] = !state.draft.equipment[key];
    },
    setDraftVehicleType(state, action) {
      state.draft.vehicleType = action.payload; // "", "panelTruck", "fully", "alcove"
    },
    applyFilters(state) {
      state.applied = state.draft;
    },
    resetDraft(state) {
      state.draft = state.applied;
    },
    resetAllFilters(state) {
      state.draft = initialFilters;
      state.applied = initialFilters;
    },
  },
});

export const {
  setDraftLocation,
  toggleDraftEquipment,
  setDraftVehicleType,
  applyFilters,
  resetDraft,
  resetAllFilters,
} = filterSlice.actions;

export const filtersReducer = filterSlice.reducer;
