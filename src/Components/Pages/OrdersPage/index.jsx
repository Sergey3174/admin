import React, { useEffect } from "react";

import DataTablesOrders from "../../Tables/DataTableOrders";
import { useDispatch } from "react-redux";
import { setBreadcrumb } from "../../../store/slices/breadcrumsInfo";

const OrdersPage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      setBreadcrumb({
        parent: "Orders",
        children: "Orders",
      }),
    );
  }, []);

  return <DataTablesOrders />;
};

export default OrdersPage;
