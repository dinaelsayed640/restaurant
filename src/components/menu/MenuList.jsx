import React, { useState } from "react";

const MenuList = ({ menuList, filterItems }) => {
  const [active, setActive] = useState(0);
  return (
    <>
      {menuList.map((category, index) => {
        return (
          <li
            key={index}
            onClick={() => {
              filterItems(category);
              setActive(index);
            }}
            className={`menu-list-item ${active === index ? "active-item" : ""}`}
          >
            {category}
          </li>
        );
      })}
    </>
  );
};

export default MenuList;
