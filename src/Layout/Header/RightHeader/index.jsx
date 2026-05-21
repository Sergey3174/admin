import React, { Fragment } from "react";

import Language from "./Language";
import Searchbar from "./Searchbar";
import Notificationbar from "./Notificationbar";
import MoonLight from "./MoonLight";
import CartHeader from "./CartHeader";
import BookmarkHeader from "./BookmarkHeader";
import UserHeader from "./UserHeader";
import { Breadcrumbs, LI, UL } from "../../../AbstractElements";
import { Col } from "reactstrap";
import { useNavigate } from "react-router";
import { LogIn } from "react-feather";
import { useSelector } from "react-redux";

const RightHeader = () => {
  const { parent, children } = useSelector((state) => state.breadcrumsInfo);

  console.log("satte", parent, children);

  return (
    <Fragment>
      <div
        className="nav-right pull-right right-header d-flex  align-items-center justify-content-between p-0 w-100"
        style={{ gap: 24 }}
      >
        {/* <div className="d-flex text-white"> */}
        <Breadcrumbs mainTitle={parent} title={children} />
        {/* <Col md="8"> */}
        <UL attrUL={{ className: "" }}>
          {/* <Language />
          <Searchbar /> */}
          {/* <BookmarkHeader /> */}
          {/* <MoonLight /> */}
          <CartHeader />
          {/* <Notificationbar /> */}

          {/* <UserHeader /> */}
        </UL>
        {/* </div> */}
        {/* </Col> */}
      </div>
    </Fragment>
  );
};

export default RightHeader;
