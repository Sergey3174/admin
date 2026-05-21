import React, { Fragment, useEffect, useState } from "react";
import { SimplePricingCard } from "../../../../Constant";
import HeaderCard from "../../../Common/Component/HeaderCard";
import Standards from "./Standard";
import { Card, Col, Container, Row } from "reactstrap";
import apiClient from "../../../../api/client";
import { useDispatch } from "react-redux";
import { setBreadcrumb } from "../../../../store/slices/breadcrumsInfo";

const PricingMembershipContain = () => {
  const [tariffs, setTariffs] = useState([]);
  const dispatch = useDispatch();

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

  useEffect(() => {
    dispatch(
      setBreadcrumb({
        parent: "Pricing",
        children: "Pricing",
      }),
    );
  }, []);

  return (
    <Fragment>
      {/* <Breadcrumbs mainTitle="Pricing" title="Pricing" /> */}
      <Container fluid={true}>
        <Row>
          <Col sm="12" className="mt-4">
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
