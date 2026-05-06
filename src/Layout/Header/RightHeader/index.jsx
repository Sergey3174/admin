import React, { Fragment } from "react";

import Language from "./Language";
import Searchbar from "./Searchbar";
import Notificationbar from "./Notificationbar";
import MoonLight from "./MoonLight";
import CartHeader from "./CartHeader";
import BookmarkHeader from "./BookmarkHeader";
import UserHeader from "./UserHeader";
import { LI, UL } from "../../../AbstractElements";
import { Col } from "reactstrap";
import { useNavigate } from "react-router";
import { LogIn } from "react-feather";

const RightHeader = () => {
  const history = useNavigate();

  const Logout = () => {
    localStorage.removeItem("profileURL");
    localStorage.removeItem("token");
    localStorage.removeItem("auth0_profile");
    localStorage.removeItem("Name");
    localStorage.removeItem("login");
    localStorage.setItem("authenticated", false);
    history(`${process.env.PUBLIC_URL}/login`);
  };
  return (
    <Fragment>
      <Col
        xxl="7"
        xl="6"
        md="7"
        className="nav-right pull-right right-header col-8 p-0 ms-auto"
      >
        {/* <Col md="8"> */}
        <UL attrUL={{ className: "simple-list nav-menus flex-row" }}>
          {/* <Language />
          <Searchbar /> */}
          <BookmarkHeader />
          {/* <MoonLight /> */}
          <CartHeader />
          {/* <Notificationbar /> */}

          <LogIn onClick={Logout} />

          {/* <UserHeader /> */}
        </UL>
        {/* </Col> */}
      </Col>
    </Fragment>
  );
};

export default RightHeader;
