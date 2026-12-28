import { Link, NavLink } from "react-router";

const Navber = () => {
  return (
    <header>
      <Link to="/" className="logo">
        LOGO
      </Link>
      <ul>
        <li>
          <NavLink to="/" className="link">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className="link">
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/product" className="link">
            Products
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className="link">
            Contact Us
          </NavLink>
        </li>
      </ul>
    </header>
  );
};

export default Navber;
