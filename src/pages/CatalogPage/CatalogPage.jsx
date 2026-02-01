import { useEffect, useRef, useState, useMemo } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import CampersList from "../../components/CampersList/CampersList";
import SearchBox from "../../components/SearchBox/SearchBox";
import LoaderRing from "../../components/LoaderRing/LoaderRing";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import { fetchCampers } from "../../redux/campers/operations";
import {
  selectFilteredCampers,
  selectCampersCount,
  selectCamperLoading,
  selectCamperError,
} from "../../redux/campers/selectors";
import { selectAppliedFilters } from "../../redux/filters/selectors";
import css from "./CatalogPage.module.css";

const STEP = 4; // скільки карточок додавати

export default function CatalogPage() {
  const dispatch = useDispatch();
  const applied = useSelector(selectAppliedFilters);
  const filtered = useSelector(selectFilteredCampers);
  const campersCount = useSelector(selectCampersCount);
  const isLoading = useSelector(selectCamperLoading);
  const error = useSelector(selectCamperError);
  const [limit, setLimit] = useState(STEP);
  const appliedKey = useMemo(() => JSON.stringify(applied), [applied]);

  useEffect(() => {
    if (campersCount === 0) {
      dispatch(fetchCampers());
    }
  }, [dispatch, campersCount]);

  useEffect(() => {
    setLimit(STEP);
  }, [appliedKey]);

  const prevAppliedKeyRef = useRef(appliedKey);

  useEffect(() => {
    if (isLoading) return;
    if (campersCount === 0) return; // список ещё не загружен — не показываем 0
    if (error) return;

    const appliedChanged = prevAppliedKeyRef.current !== appliedKey;
    if (!appliedChanged) return;

    prevAppliedKeyRef.current = appliedKey;

    const count = filtered.length;

    toast.dismiss("search-result");
    if (count === 0) {
      toast("Nothing was found for your request.", {
        id: "search-result",
        duration: 2500,
      });
    } else {
      toast.success(`${count} campers found matching your search`, {
        id: "search-result",
        duration: 2500,
      });
    }
  }, [appliedKey, isLoading, campersCount, filtered.length, error]);

  if (error && campersCount === 0) {
    return (
      <div className={css.wrapper_catalog}>
        <SearchBox />
        <div>
          <ErrorMessage message={error} />
        </div>
      </div>
    );
  }

  const visible = filtered.slice(0, limit);
  const canLoadMore = visible.length < filtered.length;

  return (
    <>
      <div className={css.wrapper_catalog}>
        <SearchBox />
        <div className={css.wrapper_list}>
          {isLoading && campersCount === 0 ? (
            <LoaderRing />
          ) : (
            <CampersList items={visible} />
          )}
          {canLoadMore && (
            <button
              className={css.load_more_btn}
              type="button"
              onClick={() => setLimit((p) => p + STEP)}
            >
              Load More
            </button>
          )}
        </div>
      </div>
    </>
  );
}
