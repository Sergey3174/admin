import React, { Fragment } from "react";
import { Link } from "react-router-dom";
import H3 from "../Headings/H3Element";
import SvgIcon from "../../Components/Common/Component/SvgIcon";

const Breadcrumbs = (props) => {
  return (
    <Fragment>
      {/* <div className="page-title"> */}
      <div className="d-flex flex-grow-1 align-items-center gap-2">
        <H3 attrH3={{ className: "mb-0 fs-5" }}>{props.mainTitle}</H3>
        <ol
          className="breadcrumb flex-grow-1 justify-content-end align-items-center mb-0 py-0"
          style={{
            color: "inherit",
            ["--bs-breadcrumb-divider-color"]: "currentColor",
            ["--bs-breadcrumb-item-active-color"]: "currentColor",
            fontSize: "13px",
            lineHeight: 1,
          }}
        >
          <li
            className="breadcrumb-item"
            style={{ color: "inherit", opacity: 1, lineHeight: 1 }}
          >
            <Link
              className="d-flex align-items-center"
              style={{ color: "inherit", opacity: 1, lineHeight: 1 }}
              to={`${process.env.PUBLIC_URL}/pages/sample-page`}
            >
              <SvgIcon
                className="breadcrumb-icon"
                iconId="stroke-home"
                style={{ stroke: "currentColor", width: "14px", height: "14px" }}
              />
            </Link>
          </li>
          {props.parent ? (
            <li
              className="breadcrumb-item"
              style={{ color: "inherit", opacity: 1, lineHeight: 1 }}
            >
              {props.parent}
            </li>
          ) : (
            ""
          )}
          {props.subParent ? (
            <li
              className="breadcrumb-item"
              style={{ color: "inherit", opacity: 1, lineHeight: 1 }}
            >
              {props.subParent}
            </li>
          ) : (
            ""
          )}
          <li
            className="breadcrumb-item active"
            style={{ color: "inherit", opacity: 1, lineHeight: 1 }}
          >
            {props.title}
          </li>
        </ol>
      </div>
    </Fragment>
  );
};

export default Breadcrumbs;
