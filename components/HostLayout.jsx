import { NavLink, Outlet } from "react-router-dom"

export default function HostLayout() {
  return (
    <>
      <nav className="host-nav">
        <NavLink to="/host" end>Tab 1</NavLink>
        <NavLink to="/host/tab2">Tab 2</NavLink>
        <NavLink to="/host/tab3">Tab 3</NavLink>
      </nav>
      <Outlet />
    </>
  )
}
