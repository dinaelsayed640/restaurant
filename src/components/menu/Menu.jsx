import "./Menu.css";
import Title from "../title/Title";
import MenuItem from "./MenuItem";
import MenuList from "./MenuList";
import { menu } from "../../Data";
import { useState } from "react";


const allMenuList = ["All", ...new Set(menu.map((menu) => menu.category))];

const Menu = () => {
  const [menuList, setMenuList] = useState(allMenuList);
  const [menuItems, setMenuItems] = useState(menu);
  const filterItems = (category) => {
    if (category === "All") {
      setMenuItems(menu);
      return;
    }
    const newMenuItems = menu.filter((item) => item.category === category);
    setMenuItems(newMenuItems);
  };
  return (
    <section className="menu section">
      <div className="container">
        <div className="menu-header">
          <Title
            subtitle="Our Menu"
            title={
              <>
                Let's Check <span>Our Menu</span>
              </>
            }
          />
          <ul className="menu-list">
            <MenuList filterItems={filterItems} menuList={menuList} />
          </ul>
        </div>
        <div className="menu-container grid">
          <MenuItem menuItems={menuItems} />
        </div>
      </div>
    </section>
  );
};

export default Menu;
