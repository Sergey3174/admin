import { Btn, H1, H3, H5, H6, LI, UL } from "../../../../AbstractElements";
import {
  Standard,
  Premium,
  LorumIpsum,
  Business,
  Extra,
  Purchase,
} from "../../../../Constant";
import React, { Fragment } from "react";
import { Col, CardBody, Card, Row } from "reactstrap";

const TARIFF_NAME = {
  package_1000: "Standart",
  package_5000: "Premium",
  package_10000: "Auther pack",
};

const Standards = ({ tariffs }) => {
  return (
    <Fragment>
      <CardBody className="pricing-content">
        <Row className="g-4">
          {tariffs.map((tariff) => (
            <Col
              xs="12"
              md="6"
              xl="3"
              xxl="3"
              className="d-flex"
              key={tariff?.key}
            >
              <Card className="w-100 text-center text-white pricing-simple">
                <CardBody className="pricingtable">
                  <H3>{TARIFF_NAME[tariff?.key] || "Tariff"}</H3>
                  <H1>{`$${tariff.price}`}</H1>
                  <H6 attrH6={{ className: "mb-0" }}>{tariff?.name}</H6>{" "}
                  <UL
                    attrUL={{
                      className: "pricing-content  flex-row mt-4 px-4",
                    }}
                  >
                    {tariff?.features?.length > 0 &&
                      tariff?.features.map((feature, index) => (
                        <LI
                          attrLI={{ className: "border-0" }}
                          key={`${tariff?.key}-${index}`}
                        >
                          {feature}
                        </LI>
                      ))}
                  </UL>
                </CardBody>
                <Btn attrBtn={{ size: "lg", color: "primary" }}>
                  <H5 attrH5={{ className: "mb-0" }}>{Purchase}</H5>
                </Btn>
              </Card>
            </Col>
          ))}
          {/* <Col xl="4 xl-50" sm="6" className="box-col-6">
            <Card className="  text-center text-white pricing-simple">
              <CardBody className="pricingtable">
                <H3>{Standard}</H3>
                <H1>{"$15"}</H1>
                <H6 attrH6={{ className: "mb-0" }}>{LorumIpsum}</H6>{" "}
                <UL
                  attrUL={{
                    className: "pricing-content  flex-row mt-4",
                  }}
                >
                  <LI attrLI={{ className: "border-0" }}>
                    {"50GB Disk Space"}
                  </LI>
                  <LI attrLI={{ className: "border-0" }}>
                    {"50 Email Accounts"}
                  </LI>
                  <LI attrLI={{ className: "border-0" }}>{"Maintenance"}</LI>
                  <LI attrLI={{ className: "border-0" }}>{"15 Subdomains"}</LI>
                </UL>
              </CardBody>
              <Btn attrBtn={{ size: "lg", color: "primary" }}>
                <H5 attrH5={{ className: "mb-0" }}>{Purchase}</H5>
              </Btn>
            </Card>
          </Col>
          <Col xl="4 xl-50" sm="6" className="box-col-6">
            <Card className="text-center pricing-simple">
              <CardBody>
                <H3>{Business}</H3>
                <H1>{"$25"}</H1>
                <H6 attrH6={{ className: "mb-0" }}>{LorumIpsum}</H6>
              </CardBody>
              <Btn attrBtn={{ size: "lg", color: "primary" }}>
                <H5 attrH5={{ className: "mb-0" }}>{Purchase}</H5>
              </Btn>
            </Card>
          </Col>
          <Col xl="4 xl-50" sm="6" className="box-col-6">
            <Card className="text-center pricing-simple">
              <CardBody>
                <H3>{Premium}</H3>
                <H1>{"$35"}</H1>
                <H6 attrH6={{ className: "mb-0" }}>{LorumIpsum}</H6>
              </CardBody>
              <Btn attrBtn={{ size: "lg", color: "primary" }}>
                <H5 attrH5={{ className: "mb-0" }}>{Purchase}</H5>
              </Btn>
            </Card>
          </Col> */}
          {/* <Col xl="3 xl-50" sm="6" className="box-col-6">
            <Card className="text-center pricing-simple">
              <CardBody>
                <H3>{Extra}</H3>
                <H1>{"$45"}</H1>
                <H6 attrH6={{ className: "mb-0" }}>{LorumIpsum}</H6>
              </CardBody>
              <Btn attrBtn={{ size: "lg", color: "primary" }}>
                <H5 attrH5={{ className: "mb-0" }}>{Purchase}</H5>
              </Btn>
            </Card>
          </Col> */}
        </Row>
      </CardBody>
    </Fragment>
  );
};
export default Standards;
