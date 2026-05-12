import React from "react";
import { Card, CardBody } from "reactstrap";
import { Image, H5 } from "../../../AbstractElements";
import RadialChart from "./RadialChart";

const SocialWidget = ({ data, className = "" }) => {
  const isLightText = className.includes("text-white");
  const cardClassName = ["social-widget", "widget-hover", className]
    .filter(Boolean)
    .join(" ");
  const iconLabel = data?.title?.charAt(0)?.toUpperCase() || "?";

  return (
    <Card className={cardClassName}>
      <CardBody>
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <div className="social-icons">
              {data.image ? (
                <Image
                  attrImage={{
                    src: require(
                      `../../../assets/images/dashboard-5/social/${data.image}`,
                    ),
                    alt: "social icon",
                  }}
                />
              ) : (
                <span className="fw-semibold">{iconLabel}</span>
              )}
            </div>
            <span>{data.title}</span>
          </div>
          <span className="font-success f-12 d-xxl-block d-xl-none">
            {data.gros}%
          </span>
        </div>
        <div className="social-content">
          <div>
            <H5 attrH5={{ className: "mb-1" }}>{data.total}</H5>
            <span className={isLightText ? "text-white-50" : "f-light"}>
              {data.subTitle}
            </span>
          </div>
          <div className="social-chart">
            <RadialChart chartData={data.chart} />
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

export default SocialWidget;
