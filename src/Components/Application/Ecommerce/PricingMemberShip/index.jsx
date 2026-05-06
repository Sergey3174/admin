import React, { Fragment, useEffect, useState } from "react";
import { Breadcrumbs } from "../../../../AbstractElements";
import { BecomeMember, SimplePricingCard } from "../../../../Constant";
import HeaderCard from "../../../Common/Component/HeaderCard";
import Standards from "./Standard";
import StandardPricingcard from "./StandardProcingCard";
import { Card, Col, Container, Row } from "reactstrap";
import apiClient from "../../../../api/client";

const PricingMembershipContain = () => {
  const [tariffs, setTariffs] = useState([]);

  const getTariffs = async () => {
    try {
      const { data } = await apiClient.get("/api/client/request/tariffs");

      const tariff = data?.items;
      if (tariff) {
        setTariffs(tariff);
      }
    } catch (error) {
      console.log("Ошибка загрузки тарифов:", error);
    }
  };

  useEffect(() => {
    getTariffs();
  }, []);

  return (
    <Fragment>
      <Breadcrumbs mainTitle="Pricing" title="Pricing" />
      <Container fluid={true}>
        <Row>
          <Col sm="12">
            {/* <Card>
              <HeaderCard title={BecomeMember} />
              <StandardPricingcard />
            </Card> */}
            <Card>
              <HeaderCard title={SimplePricingCard} />
              <Standards tariffs={tariffs} />
            </Card>
          </Col>
        </Row>
      </Container>
    </Fragment>
  );
};
export default PricingMembershipContain;
