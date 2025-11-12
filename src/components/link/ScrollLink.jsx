import { Link } from "react-scroll";

const ScrollLink = ({ to, name, className, icon, extraProps = {} }) => {
  return (
    <Link
      smooth={true}
      duration={500}
      {...extraProps}
      style={{ cursor: "pointer" }}
      to={to}
      className={className}
    >
      {name}
      {icon && icon}
    </Link>
  );
};

export default ScrollLink;
