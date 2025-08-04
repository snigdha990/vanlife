import { NavLink, Outlet } from 'react-router-dom';

export default function HostLayout() {
  return (
    <>
      <nav className='hostlayout-nav'>
        <NavLink
          to="."
          end
          className={({ isActive }) => isActive ? "hostlayout active" : "hostlayout"}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="income"
          className={({ isActive }) => isActive ? "hostlayout active" : "hostlayout"}
        >
          Income
        </NavLink>

        <NavLink
          to="review"
          className={({ isActive }) => isActive ? "hostlayout active" : "hostlayout"}
        >
          Reviews
        </NavLink>
        
        <NavLink
          to="vans"
          className={({ isActive }) => isActive ? "hostlayout active" : "hostlayout"}
        >
          Vans
        </NavLink>
      </nav>
      <Outlet />
    </>
  );
}
