import React from "react";
// import OrderStatusDropdown from "../../Components/Common/Component/OrderStatusDropdown";

const formatAmount = (amount) => {
  if (amount == null) return "-";

  return `${Number(amount).toLocaleString("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ₽`;
};

const STATUS_BADGE_CLASS = {
  created: "badge-light-primary",
  started: "badge-light-warning",
  processing: "badge-light-info",
  completed: "badge-light-success",
  canceled: "badge-light-danger",
};

const getHolderName = (holder) => {
  if (!holder) return "-";

  return [holder.last_name, holder.first_name, holder.middle_name]
    .filter(Boolean)
    .join(" ");
};

export const getTableColumnsOrders = ({ refetch }) => [
  {
    id: 2,
    name: "Date",
    selector: (row) => row.created_at || "-",
    sortable: true,
    sortField: "created_at",
    grow: 1.2,
    minWidth: "150px",
    wrap: true,
  },
  {
    id: 3,
    name: "Amount",
    selector: (row) => row.amount ?? 0,
    cell: (row) => (
      <div className="w-100 text-start">
        <span className="fw-semibold">{formatAmount(row.amount)}</span>
      </div>
    ),
    sortable: true,
    sortField: "amount",
    style: {
      justifyContent: "flex-start",
    },
    grow: 1,
    minWidth: "140px",
    wrap: true,
  },
  {
    name: "State",
    selector: (row) => row.state || "-",
    cell: (row) => (
      <span className={`badge ${STATUS_BADGE_CLASS[row?.state] || ""}`}>
        {row?.state}
      </span>
    ),
    center: true,
    grow: 0.9,
    minWidth: "130px",
  },
  {
    id: 1,
    name: "Internal ID",
    selector: (row) => row.internal_id || "-",
    sortable: true,
    sortField: "id",
    grow: 1.4,
    minWidth: "190px",
    wrap: true,
  },
  {
    name: "External ID",
    selector: (row) => row.external_id || "-",
    cell: (row) => row.external_id || "-",
    grow: 1.4,
    minWidth: "190px",
    wrap: true,
  },
  {
    name: "Country",
    selector: (row) => row.payment_account?.country_code || "-",
    grow: 1.3,
    minWidth: "160px",
    wrap: true,
  },
  {
    name: "Provider",
    selector: (row) => row.payment_account?.provider || "-",
    grow: 1.3,
    minWidth: "160px",
    wrap: true,
  },
  {
    name: "Method",
    selector: (row) => row?.method || "-",
    center: true,
    grow: 0.8,
    minWidth: "110px",
  },
  {
    name: "Card Number",
    selector: (row) => row.payment_account?.number || "-",
    grow: 1.5,
    minWidth: "180px",
    wrap: true,
  },
  // {
  //   name: "Operator",
  //   selector: (row) => row.payment_account?.phone_provider || "-",
  //   grow: 1.3,
  //   minWidth: "160px",
  //   wrap: true,
  // },
  {
    name: "Account Phone",
    selector: (row) => row.payment_account?.phone || "-",
    grow: 1.3,
    minWidth: "170px",
    wrap: true,
  },
  // {
  //   name: "Phone Transfer",
  //   selector: (row) => (row.payment_account?.phone_transfer ? "Yes" : "No"),
  //   cell: (row) => (
  //     <span
  //       className={`badge ${
  //         row.payment_account?.phone_transfer
  //           ? "badge-light-success"
  //           : "badge-light-secondary"
  //       }`}
  //     >
  //       {row.payment_account?.phone_transfer ? "Yes" : "No"}
  //     </span>
  //   ),
  //   center: true,
  //   grow: 0.9,
  //   minWidth: "140px",
  // },
  {
    name: "Holder",
    selector: (row) => getHolderName(row.payment_account?.holder),
    grow: 1.6,
    minWidth: "220px",
    wrap: true,
  },
  {
    name: "Link",
    selector: (row) => row.link || "-",
    cell: (row) =>
      row?.qr_url ? (
        <a
          href={row?.qr_url}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary btn-xs"
        >
          Open Link
        </a>
      ) : (
        ""
      ),

    center: true,
    grow: 1,
    minWidth: "140px",
  },
  // {
  //   name: "Holder ID",
  //   selector: (row) => row.payment_account?.holder?.id || "-",
  //   grow: 0.8,
  //   minWidth: "110px",
  //   wrap: true,
  // },
  // {
  //   name: "Merchant",
  //   selector: (row) => row?.merchant?.login || "-",
  //   grow: 1.8,
  //   minWidth: "260px",
  //   wrap: true,
  // },
  // {
  //   name: "Holder Phone",
  //   selector: (row) => row.payment_account?.holder?.phone || "-",
  //   grow: 1.4,
  //   minWidth: "180px",
  //   wrap: true,
  // },
  // {
  //   name: "Holder Email",
  //   selector: (row) => row.payment_account?.holder?.email || "-",
  //   grow: 1.8,
  //   minWidth: "260px",
  //   wrap: true,
  // },
];
