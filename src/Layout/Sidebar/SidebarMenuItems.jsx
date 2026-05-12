import React, { Fragment, useContext } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import SvgIcon from "../../Components/Common/Component/SvgIcon";
import CustomizerContext from "../../_helper/Customizer";
import { MENUITEMS } from "./Menu";
import { HelpCircle, LogIn } from "react-feather";
import { resetStore } from "../../store";

const SidebarMenuItems = ({
  setMainMenu,
  sidebartoogle,
  setNavActive,
  activeClass,
}) => {
  const { layout } = useContext(CustomizerContext);
  const layout1 = localStorage.getItem("sidebar_layout") || layout;
  const history = useNavigate();
  const dispatch = useDispatch();
  const documentationUrl =
    process.env.REACT_APP_DOCUMENTATION_URL ||
    "https://react.pixelstrap.com/cuba/document/";

  const Logout = () => {
    dispatch(resetStore());
    localStorage.removeItem("profileURL");
    localStorage.removeItem("token");
    localStorage.removeItem("userInfo");
    localStorage.removeItem("auth0_profile");
    localStorage.removeItem("Name");
    localStorage.removeItem("login");
    localStorage.setItem("authenticated", false);
    history(`${process.env.PUBLIC_URL}/login`);
  };

  const openDocumentation = () => {
    window.open(documentationUrl, "_blank", "noopener,noreferrer");
  };

  const CurrentPath = window.location.pathname;

  const { t } = useTranslation();
  const getSidebarItemClassName = (items, itemIndex, isActiveItem) => {
    const isPrevToActive = Boolean(items[itemIndex + 1]?.active);
    const isNextToActive = Boolean(items[itemIndex - 1]?.active);

    return [
      "sidebar-link",
      "sidebar-title",
      isActiveItem ? "active active-new" : "",
      isPrevToActive ? "active-neighbor-top" : "",
      isNextToActive ? "active-neighbor-bottom" : "",
    ]
      .filter(Boolean)
      .join(" ");
  };

  const toggletNavActive = (item) => {
    if (window.innerWidth <= 991) {
      const pageHeader = document.querySelector(".page-header");
      const sidebarWrapper = document.querySelector(".sidebar-wrapper");
      const megaMenu = document.querySelector(".mega-menu-container");

      if (pageHeader) {
        pageHeader.className = "page-header close_icon";
      }

      if (sidebarWrapper) {
        sidebarWrapper.className = "sidebar-wrapper close_icon ";
      }

      if (megaMenu) {
        megaMenu.classList.remove("d-block");
      }

      if (item.type === "sub") {
        if (pageHeader) {
          pageHeader.className = "page-header";
        }

        if (sidebarWrapper) {
          sidebarWrapper.className = "sidebar-wrapper";
        }
      }
    }
    if (!item.active) {
      MENUITEMS.map((a) => {
        a.Items.filter((Items) => {
          if (a.Items.includes(item)) Items.active = false;
          if (!Items.children) return false;
          Items.children.forEach((b) => {
            if (Items.children.includes(item)) {
              b.active = false;
            }
            if (!b.children) return false;
            b.children.forEach((c) => {
              if (b.children.includes(item)) {
                c.active = false;
              }
            });
          });
          return Items;
        });
        return a;
      });
    }
    item.active = true;
    setMainMenu({ mainmenu: MENUITEMS });
  };

  return (
    <>
      {MENUITEMS.map((Item, i) => (
        <Fragment key={i}>
          {/* <li className="sidebar-main-title">
            <div>
              <h6 className="lan-1">{t(Item.menutitle)}</h6>
            </div>
          </li> */}
          <li className="sidebar-parent-column">
            <div className="sidebar-parent-inner">
              <div className="sidebar-parent-list">
                {Item.Items.map((menuItem, i) => {
                  const isActiveItem = Boolean(menuItem.active);
                  const sidebarItemClassName = getSidebarItemClassName(
                    Item.Items,
                    i,
                    isActiveItem,
                  );

                  return (
                    <div className="sidebar-list sidebar-parent-item" key={i}>
                      {menuItem.type === "sub" ? (
                        <a
                          href="javascript"
                          className={sidebarItemClassName}
                          onClick={(event) => {
                            event.preventDefault();
                            setNavActive(menuItem);
                            activeClass(menuItem.active);
                          }}
                        >
                          <SvgIcon
                            className="stroke-icon"
                            iconId={`stroke-${menuItem.icon}`}
                          />
                          <SvgIcon
                            className="fill-icon"
                            iconId={`fill-${menuItem.icon}`}
                          />
                          <span>{t(menuItem.title)}</span>
                          <div
                            className={`radius-top ${isActiveItem ? "active" : ""}`}
                          >
                            <div className="wrapper-radius"></div>
                          </div>
                          <div
                            className={`radius-bottom ${isActiveItem ? "active" : ""}`}
                          >
                            <div className="wrapper-radius"></div>
                          </div>
                        </a>
                      ) : (
                        ""
                      )}

                      {menuItem.type === "link" ? (
                        <Link
                          to={menuItem.path + "/"}
                          className={`sidebar-link sidebar-title link-nav  ${CurrentPath.includes(menuItem.title.toLowerCase()) ? "active" : ""}`}
                          onClick={() => toggletNavActive(menuItem)}
                        >
                          <SvgIcon
                            className="stroke-icon"
                            iconId={`stroke-${menuItem.icon}`}
                          />
                          <SvgIcon
                            className="fill-icon"
                            iconId={`fill-${menuItem.icon}`}
                          />
                          <span>{t(menuItem.title)}</span>
                          {menuItem.badge ? (
                            <label className={menuItem.badge}>
                              {menuItem.badgetxt}
                            </label>
                          ) : (
                            ""
                          )}
                        </Link>
                      ) : (
                        ""
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="sidebar-parent-bottom">
                <div className="sidebar-parent-list">
                  {Item.BottomItems.map((menuItem, i) => {
                    const isActiveItem = Boolean(menuItem.active);
                    const sidebarItemClassName = getSidebarItemClassName(
                      Item.BottomItems,
                      i,
                      isActiveItem,
                    );

                    return (
                      <div className="sidebar-list sidebar-parent-item" key={i}>
                        {menuItem.type === "sub" ? (
                          <a
                            href="javascript"
                            className={sidebarItemClassName}
                            onClick={(event) => {
                              event.preventDefault();
                              setNavActive(menuItem);
                              activeClass(menuItem.active);
                            }}
                          >
                            <SvgIcon
                              className="stroke-icon"
                              iconId={`stroke-${menuItem.icon}`}
                            />
                            <SvgIcon
                              className="fill-icon"
                              iconId={`fill-${menuItem.icon}`}
                            />
                            <span>{t(menuItem.title)}</span>
                            <div
                              className={`radius-top ${isActiveItem ? "active" : ""}`}
                            >
                              <div className="wrapper-radius"></div>
                            </div>
                            <div
                              className={`radius-bottom ${isActiveItem ? "active" : ""}`}
                            >
                              <div className="wrapper-radius"></div>
                            </div>
                          </a>
                        ) : (
                          ""
                        )}

                        {menuItem.type === "link" ? (
                          <Link
                            to={menuItem.path + "/"}
                            className={`sidebar-link sidebar-title link-nav  ${CurrentPath.includes(menuItem.title.toLowerCase()) ? "active" : ""}`}
                            onClick={() => toggletNavActive(menuItem)}
                          >
                            <SvgIcon
                              className="stroke-icon"
                              iconId={`stroke-${menuItem.icon}`}
                            />
                            <SvgIcon
                              className="fill-icon"
                              iconId={`fill-${menuItem.icon}`}
                            />
                            <span>{t(menuItem.title)}</span>
                            {menuItem.badge ? (
                              <label className={menuItem.badge}>
                                {menuItem.badgetxt}
                              </label>
                            ) : (
                              ""
                            )}
                          </Link>
                        ) : (
                          ""
                        )}
                      </div>
                    );
                  })}
                </div>
                <button
                  type="button"
                  className="sidebar-parent-action"
                  onClick={Logout}
                  title="Logout"
                  aria-label="Logout"
                >
                  <LogIn />
                </button>
              </div>
            </div>
          </li>
          <li className="sidebar-children-panel">
            <div className="sidebar-children-list">
              {Item.Items.filter((menuItem) => menuItem.children?.length).map(
                (menuItem, index) => (
                  <div className="sidebar-children-card" key={index}>
                    <h6 className="sidebar-children-title">
                      {t(menuItem.title)}
                    </h6>
                    <div className="sidebar-children-group">
                      {menuItem.children.map((childrenItem, childIndex) => (
                        <Link
                          key={childIndex}
                          to={childrenItem.path}
                          className={`sidebar-children-link ${CurrentPath === childrenItem.path ? "active" : ""}`}
                          onClick={() => toggletNavActive(childrenItem)}
                        >
                          {t(childrenItem.title)}
                        </Link>
                      ))}
                    </div>
                  </div>
                ),
              )}
            </div>

            <div
              className="sidebar-children-list"
              style={{ marginTop: "auto", marginBottom: "25px" }}
            >
              {Item.BottomItems.filter(
                (menuItem) => menuItem.children?.length,
              ).map((menuItem, index) => (
                <div className="sidebar-children-card" key={index}>
                  <h6 className="sidebar-children-title">
                    {t(menuItem.title)}
                  </h6>
                  <div className="sidebar-children-group">
                    {menuItem.children.map((childrenItem, childIndex) => (
                      <Link
                        key={childIndex}
                        to={childrenItem.path}
                        className={`sidebar-children-link ${CurrentPath === childrenItem.path ? "active" : ""}`}
                        onClick={() => toggletNavActive(childrenItem)}
                      >
                        {t(childrenItem.title)}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </li>
        </Fragment>
      ))}
    </>
  );
};

export default SidebarMenuItems;
