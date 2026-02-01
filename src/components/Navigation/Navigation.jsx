import { Suspense } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import LoaderRing from "../LoaderRing/LoaderRing";
import clsx from "clsx";
import css from "./Navigation.module.css";

const buildLink = ({ isActive }) => {
  return clsx(css.link, isActive && css.active);
};

const Navigation = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className={css.container}>
      <header className={clsx(css.header, !isHome && css.headerSecondary)}>
        <div className={css.inner}>
          <svg className={css.logo}>
            <use href="/camp.svg#icon-Logo" width={136} height={16}></use>
          </svg>
          <nav className={css.nav}>
            <NavLink className={buildLink} to="/">
              Home
            </NavLink>
            <NavLink className={buildLink} to="/catalog">
              Catalog
            </NavLink>
          </nav>
        </div>
      </header>
      <main className={css.main}>
        <div className={css.inner}>
          <Suspense fallback={<LoaderRing />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
    </div>
  );
};

export default Navigation;
