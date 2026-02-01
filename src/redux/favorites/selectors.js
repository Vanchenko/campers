import { createSelector } from "@reduxjs/toolkit";
import { selectCampers } from "../campers/selectors";

export const selectFavoriteIds = (state) => state.favorites.ids;
export const selectIsFavorite = (state, id) => state.favorite.ids.includes(id);

export const selectFavoriteCampers = createSelector(
  [selectCampers, selectFavoriteIds],
  (campers, ids) => campers.filter((c) => ids.includes(c.id)),
);
