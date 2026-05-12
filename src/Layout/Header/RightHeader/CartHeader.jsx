import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Progressbar } from "../../../AbstractElements";
import SvgIcon from "../../../Components/Common/Component/SvgIcon";
import { fetchTariffRequests } from "../../../store/slices/tariffRequestsSlice";

const TARIFF_NAME = {
  package_1000: "Standart",
  package_5000: "Premium",
  package_10000: "Auther pack",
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

const formatPackagePrice = (item) => {
  if (item?.tariff?.price) {
    return `$${item.tariff.price}`;
  }

  if (item?.source === "welcome") {
    return "Starter package";
  }

  return "Active package";
};

const CartHeader = () => {
  const dispatch = useDispatch();
  const [dropdownOpen, setDropdownOpen] = useState(false);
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

  const totalProgressValue = useMemo(() => {
    const totalRequests = requestItems.reduce(
      (sum, item) => sum + (item?.total_requests || 0),
      0,
    );
    const remainingRequests = requestItems.reduce(
      (sum, item) => sum + (item?.remaining_requests || 0),
      0,
    );

    if (!totalRequests) {
      return 0;
    }

    const usedRequests = totalRequests - remainingRequests;
    return Math.min(100, Math.round((usedRequests / totalRequests) * 100));
  }, [requestItems]);

  return (
    <li className="cart-nav onhover-dropdown">
      <div className="cart-box" onClick={() => setDropdownOpen(!dropdownOpen)}>
        <SvgIcon iconId="stroke-ecommerce" />
        {/* <span className="badge rounded-pill badge-success">
          {requests?.total_remaining_requests ?? 0}
        </span> */}
      </div>

      <div
        className={`cart-dropdown onhover-show-div ${dropdownOpen ? "active" : ""}`}
      >
        <h6 className="mb-3 f-20 dropdown-title">Request packages</h6>
        <ul>
          <li className="mt-0 pt-0">
            <div className="media">
              <div className="media-body w-100">
                <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
                  <span className="d-block fw-semibold">Total remaining</span>
                  <span className="badge badge-light-primary top-0">
                    {requests?.total_remaining_requests ?? 0}
                  </span>
                </div>

                <Progressbar
                  attrProgress={{
                    value: totalProgressValue,
                    color: "primary",
                    className: "sm-progress-bar",
                  }}
                />
              </div>
            </div>
          </li>

          {requestItems.map((item) => {
            const totalRequests = item?.total_requests || 0;
            const remainingRequests = item?.remaining_requests || 0;
            const usedRequests = Math.max(0, totalRequests - remainingRequests);
            const progressValue = totalRequests
              ? Math.min(100, Math.round((usedRequests / totalRequests) * 100))
              : 0;

            return (
              <li className="mt-0 pt-3" key={item?.id}>
                <div className="media">
                  <div className="media-body w-100">
                    <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
                      <div>
                        <span className="d-block fw-semibold">
                          {formatPackageTitle(item)}
                        </span>
                        {/* <small className="text-muted d-block">
                          {formatPackagePrice(item)}
                        </small> */}
                      </div>
                      <span className="badge badge-light-primary top-0">
                        {`${progressValue}%`}
                      </span>
                    </div>

                    <span className="d-block mb-2">
                      {`Использовано ${usedRequests} из ${totalRequests} запросов`}
                    </span>

                    <Progressbar
                      attrProgress={{
                        value: progressValue,
                        color:
                          item?.source === "welcome" ? "success" : "primary",
                        className: "sm-progress-bar",
                      }}
                    />
                  </div>
                </div>
              </li>
            );
          })}

          <div className="text-center pt-2 px-3">
            <Link
              to={`${process.env.PUBLIC_URL}/service/pricing`}
              className="btn btn-primary view-checkout w-100"
            >
              Открыть тарифы
            </Link>
          </div>
        </ul>
      </div>
    </li>
  );
};

export default CartHeader;
