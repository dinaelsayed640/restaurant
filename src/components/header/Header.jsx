import Logo from "../../assets/logo.png";
import { navLinks } from "../../Data";
import ScrollLink from "../link/ScrollLink";
import { FaCircleArrowRight } from "react-icons/fa6";
import { RiMenu2Fill } from "react-icons/ri";
import "./Header.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // 👈 خلي ده من react-router-dom
import { animateScroll } from "react-scroll";

const Header = () => {
  const [scrollNav, setScrollNav] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  const changeNav = () => {
    if (window.scrollY >= 80) {
      setScrollNav(true);
    } else {
      setScrollNav(false);
    }
  };

  const scrollTop = () => {
    animateScroll.scrollToTop();
    setActiveLink("home");
  };

  const handleSetActive = (to) => {
    setActiveLink(to);
  };

  useEffect(() => {
    window.addEventListener("scroll", changeNav);
  }, []);

  return (
    <header className={`${scrollNav ? "scroll-header" : ""} header`}>
      <nav className="nav container">
        {/* اللوجو */}
        <a onClick={scrollTop} className="nav-logo" href="#">
          <img src={Logo} alt="Logo" className="nav-logo-img" />
        </a>

        {/* روابط السكاشن */}
        <div className={`${showMenu ? "nav-menu show-menu" : "nav-menu"}`}>
          <ul className="nav-list">
            {navLinks.map((navLink, index) => (
              <li className="nav-item" key={index}>
                <ScrollLink
                  to={navLink}
                  name={navLink}
                  extraProps={{
                    spy: true,
                    smooth: true,
                    onSetActive: () => handleSetActive(navLink),
                  }}
                  className={`nav-link ${
                    activeLink === navLink ? "active-link" : ""
                  }`}
                />
              </li>
            ))}
          </ul>
        </div>

        {/* أزرار */}
        <div className="nav-buttons">
          <ScrollLink
            to="reservation"
            name="Book Now"
            extraProps={{ offset: -150 }}
            className="button"
            icon={<FaCircleArrowRight className="button-icon" />}
          />
          <RiMenu2Fill
            onClick={() => setShowMenu(!showMenu)}
            className="nav-toggler"
          />
        </div>

        {/* 👇 روابط الصفحات */}
        <div className="auth-buttons">
          <Link to="/login" className="btn login-btn">
            Login
          </Link>
          <Link to="/register" className="btn register-btn">
            Register
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
