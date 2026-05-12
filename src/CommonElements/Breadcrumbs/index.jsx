import React, { Fragment } from "react";
import { Row, Col } from "reactstrap";
import { Link } from "react-router-dom";
import H3 from "../Headings/H3Element";
import SvgIcon from "../../Components/Common/Component/SvgIcon";

const Breadcrumbs = (props) => {
  return (
    <Fragment>
      <div className="page-title">
        <Row>
          <Col xs="12" sm="6">
            <H3>{props.mainTitle}</H3>
          </Col>
          <Col xs="12" sm="6">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to={`${process.env.PUBLIC_URL}/pages/sample-page`}>
                  <SvgIcon iconId="stroke-home" />
                </Link>
              </li>
              {props.parent ? (
                <li className="breadcrumb-item">{props.parent}</li>
              ) : (
                ""
              )}
              {props.subParent ? (
                <li className="breadcrumb-item">{props.subParent}</li>
              ) : (
                ""
              )}
              <li className="breadcrumb-item active">{props.title}</li>
            </ol>
          </Col>
        </Row>
      </div>
    </Fragment>
  );
};

export default Breadcrumbs;
