import React, { Fragment, useState, useEffect, useContext } from "react";
import CustomContext from "../../_helper/Customizer";
import { MENUITEMS } from "./Menu";
import SidebarIcon from "./SidebarIcon";
import SidebarLogo from "./SidebarLogo";
import SidebarMenu from "./SidebarMenu";

const Sidebar = (props) => {
  const customizer = useContext(CustomContext);
  const { toggleIcon, toggleSidebar } = useContext(CustomContext);
  const id = window.location.pathname.split("/").pop();
  const defaultLayout = Object.keys(customizer.layout);

  const layout = id ? id : defaultLayout;
  // eslint-disable-next-line
  const [mainmenu, setMainMenu] = useState(MENUITEMS);

  const [width, setWidth] = useState(0);

  const handleScroll = () => {
    const sidebarMain = document.querySelector(".sidebar-main");

    if (window.scrollY > 400) {
      if (sidebarMain) {
        sidebarMain.className = "sidebar-main hovered";
      }
    } else {
      if (document.getElementById("sidebar-main") && sidebarMain) {
        sidebarMain.className = "sidebar-main";
      }
    }
  };

  useEffect(() => {
    const leftArrow = document.querySelector(".left-arrow");
    if (leftArrow) {
      leftArrow.classList.add("d-none");
    }
    window.addEventListener("resize", handleResize);
    handleResize();
    const currentUrl = window.location.pathname;
    const findActiveMenuItem = (menuEntry) => {
      if (menuEntry.path === currentUrl) {
        setNavActive(menuEntry);
        return true;
      }

      if (!menuEntry.children) {
        return false;
      }

      return menuEntry.children.some((childEntry) => findActiveMenuItem(childEntry));
    };

    MENUITEMS.forEach((menuGroup) => {
      const topLevelEntries = [
        ...(menuGroup.Items || []),
        ...(menuGroup.BottomItems || []),
      ];

      topLevelEntries.some((menuEntry) => findActiveMenuItem(menuEntry));
    });
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [layout]);

  const handleResize = () => {
    setWidth(window.innerWidth - 500);
  };

  const activeClass = () => {
    const overlay = document.querySelector(".bg-overlay1");
    if (overlay) {
      overlay.classList.add("active");
    }
  };

  const setNavActive = (item) => {
    const resetMenuBranch = (menuEntry) => {
      menuEntry.active = false;

      if (!menuEntry.children) {
        return;
      }

      menuEntry.children.forEach((childEntry) => {
        resetMenuBranch(childEntry);
      });
    };

    const topLevelEntries = (menuItems) => [
      ...(menuItems.Items || []),
      ...(menuItems.BottomItems || []),
    ];

    MENUITEMS.map((menuItems) => {
      topLevelEntries(menuItems).forEach((entry) => {
        if (entry !== item) {
          resetMenuBranch(entry);

          const overlay = document.querySelector(".bg-overlay1");
          if (overlay) {
            overlay.classList.remove("active");
          }
        }

        if (entry.children && entry.children.includes(item)) {
          entry.active = true;
          const sidebarLinks = document.querySelector(".sidebar-links");
          if (sidebarLinks) {
            sidebarLinks.classList.add("active");
          }
        }

        if (entry.children) {
          entry.children.forEach((submenuItems) => {
            if (submenuItems.children && submenuItems.children.includes(item)) {
              entry.active = true;
              submenuItems.active = true;
            }
          });
        }
      });
      return menuItems;
    });
    item.active = true;
    setMainMenu({ mainmenu: MENUITEMS });
  };

  const closeOverlay = () => {
    const overlay = document.querySelector(".bg-overlay1");
    const sidebarLinks = document.querySelector(".sidebar-links");

    toggleSidebar(true);

    if (overlay) {
      overlay.classList.remove("active");
    }

    if (sidebarLinks) {
      sidebarLinks.classList.remove("active");
    }
  };

  return (
    <Fragment>
      <div
        className="bg-overlay1"
        onClick={() => {
          closeOverlay();
        }}
      ></div>
      <div
        className={`sidebar-wrapper ${toggleIcon ? "close_icon" : ""}`}
        sidebar-layout="stroke-svg"
      >
        <SidebarIcon />
        <SidebarLogo />
        {/* sidebartoogle={sidebartoogle} */}
        <SidebarMenu
          setMainMenu={setMainMenu}
          props={props}
          setNavActive={setNavActive}
          activeClass={activeClass}
          width={width}
        />
      </div>
    </Fragment>
  );
};

export default Sidebar;
