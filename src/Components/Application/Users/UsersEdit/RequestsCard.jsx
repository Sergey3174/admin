import React, { Fragment, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
import { H4 } from "../../../../AbstractElements";
import { SocialWidgetDataWidgetPage } from "../../../../Data/Social";
import { fetchTariffRequests } from "../../../../store/slices/tariffRequestsSlice";
import SocialWidget from "../../../Common/CommonWidgets/SocialWidget";

const TARIFF_NAME = {
  package_1000: "Standart",
  package_5000: "Premium",
  package_10000: "Author pack",
};

const formatPackageTitle = (item) => {
  if (item?.source === "welcome") {
    return "Welcome";
  }

  return (
    TARIFF_NAME[item?.tariff?.key] ||
    item?.tariff?.name ||
    item?.source ||
    "Tariff"
  );
};

const getProgressValue = (item) => {
  const totalRequests = item?.total_requests || 0;
  const remainingRequests = item?.remaining_requests || 0;

  if (!totalRequests) {
    return 0;
  }

  const usedRequests = Math.max(0, totalRequests - remainingRequests);
  return Math.min(100, Math.round((usedRequests / totalRequests) * 100));
};

const toTariffWidgetData = (item) => {
  const totalRequests = item?.total_requests || 0;
  const remainingRequests = item?.remaining_requests || 0;
  const usedRequests = Math.max(0, totalRequests - remainingRequests);
  const progressValue = getProgressValue(item);

  return {
    title: formatPackageTitle(item),
    total: remainingRequests + " Requests",
    subTitle: `Used ${usedRequests} of ${totalRequests}`,
    gros: progressValue,
    chart: {
      color: [item?.source === "welcome" ? "#54BA4A" : "var(--theme-deafult)"],
      series: [progressValue],
    },
  };
};

const RequestsCard = () => {
  const dispatch = useDispatch();
  const requests = useSelector((state) => state.tariffRequests.data);
  const tariffRequestsStatus = useSelector(
    (state) => state.tariffRequests.status,
  );

  useEffect(() => {
    if (tariffRequestsStatus === "idle") {
      dispatch(fetchTariffRequests());
    }
  }, [dispatch, tariffRequestsStatus]);

  const requestItems = requests?.items || [];
  const tariffWidgets = requestItems.map(toTariffWidgetData);

  return (
    <Fragment>
      <Card className="user-profile-card text-white h-100 w-100">
        <CardHeader>
          <H4 attrH4={{ className: "card-title mb-0" }}>My Tariffs</H4>
        </CardHeader>
        <CardBody>
          {/* <Row className="g-3">
            {SocialWidgetDataWidgetPage.map((item, index) => (
              <Col xl="6" key={`social-${index}`}>
                <SocialWidget data={item} className="text-white" />
              </Col>
            ))}
          </Row> */}

          <div className="">
            <Row className="g-3">
              {tariffRequestsStatus === "loading" && (
                <Col xs="12">
                  <div className="text-white-50">
                    Loading tariff requests...
                  </div>
                </Col>
              )}

              {tariffRequestsStatus !== "loading" &&
                requestItems.map((item, index) => (
                  <Col
                    xl="6"
                    key={
                      item?.id ??
                      `${item?.source}-${item?.tariff?.key}-${index}`
                    }
                  >
                    <SocialWidget
                      data={tariffWidgets[index]}
                      className="text-white"
                    />
                  </Col>
                ))}

              {tariffRequestsStatus === "succeeded" &&
                requestItems.length === 0 && (
                  <Col xs="12">
                    <div className="text-white-50">
                      No tariff requests found.
                    </div>
                  </Col>
                )}

              {tariffRequestsStatus === "failed" && (
                <Col xs="12">
                  <div className="text-danger">
                    Failed to load tariff requests.
                  </div>
                </Col>
              )}
            </Row>
          </div>
        </CardBody>
      </Card>
    </Fragment>
  );
};

export default RequestsCard;
