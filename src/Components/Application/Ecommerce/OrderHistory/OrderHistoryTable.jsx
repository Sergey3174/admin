import React from "react";
import DataTable from "react-data-table-component";
import { MoreVertical } from "react-feather";
import { Link } from "react-router-dom";
import { Image } from "../../../../AbstractElements";
import { OrderHistoryDataTable } from "../../../../Data/Ecommerce/Orderhistory";
import { useLoadTable } from "../../../../Hooks/useLoadTable";

const OrderHistoryTable = () => {
  const updatedData = {
    ...OrderHistoryDataTable,
    productRow: OrderHistoryDataTable.productRow.map((item) => {
      return {
        product: (
          <Image
            attrImage={{
              className: "img-fluid img-30 border-0",
              src: require(`../../../../assets/images/product/${item.product}`),
              alt: "",
            }}
          />
        ),
        productName: (
          <div className="product-name">
            <Link to="#javascript"> {item.productName}</Link>
            <div className="order-process">
              <span
                className={`order-process-circle ${item.statusCode ? item.statusCode : ""}`}
              ></span>
              {item.status}
            </div>
          </div>
        ),
        size: item.size,
        color: item.color,
        articleNumber: item.articleNumber,
        units: item.units,
        price: item.price,
        action: <MoreVertical />,
      };
    }),
    productColumns: [
      ...OrderHistoryDataTable.productColumns,
      {
        name: <i className="fa fa-angle-down" />,
        selector: (row) => row.action,
        sortable: false,
        center: true,
        minWidth: "50px",
        maxWidth: "60px",
      },
    ],
  };

  const { items, setPage, setPerPage } = useLoadTable({
    link: "/api/client/orders?state=completed",
  });

  return (
    <div className="table-responsive table-bordernone orderHistoryTable product-table">
      <DataTable
        pagination
        paginationServer
        columns={updatedData.productColumns}
        data={items}
        highlightOnHover={true}
        striped={true}
        responsive={true}
        paginationRowsPerPageOptions={[5, 10, 20, 50]}
        onChangePage={setPage}
        onChangeRowsPerPage={setPerPage}
        noDataComponent={
          <div className="w-100 bg-dark text-white text-center py-4">
            There are no records to display
          </div>
        }
      />
    </div>
  );
};

export default OrderHistoryTable;
