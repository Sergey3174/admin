import React from "react";

const STATUS_BADGE_CLASS = {
  created: "badge-light-primary",
  in_progress: "badge-light-warning",
  completed: "badge-light-success",
  canceled: "badge-light-danger",
};

export const taskMockData = [
  {
    id: 1,
    account_number: "ACC-100245",
    status: "created",
  },
  {
    id: 2,
    account_number: "ACC-100246",
    status: "in_progress",
  },
  {
    id: 3,
    account_number: "ACC-100247",
    status: "completed",
  },
  {
    id: 4,
    account_number: "ACC-100248",
    status: "canceled",
  },
  {
    id: 5,
    account_number: "ACC-100249",
    status: "created",
  },
];

export const getTableColumnsTasks = () => [
  {
    id: 1,
    name: "ID",
    selector: (row) => row.id || "-",
    sortable: true,
    sortField: "id",
    grow: 0.7,
    minWidth: "100px",
    wrap: true,
  },
  {
    id: 2,
    name: "Account Number",
    selector: (row) => row.account_number || "-",
    cell: (row) => (
      <div className="w-100 text-start">
        <span className="fw-semibold">{row.account_number || "-"}</span>
      </div>
    ),
    sortable: true,
    sortField: "account_number",
    style: {
      justifyContent: "flex-start",
    },
    grow: 1.4,
    minWidth: "180px",
    wrap: true,
  },
  {
    id: 3,
    name: "Status",
    selector: (row) => row.status || "-",
    cell: (row) => (
      <span className={`badge ${STATUS_BADGE_CLASS[row?.status] || ""}`}>
        {row?.status || "-"}
      </span>
    ),
    style: {
      justifyContent: "flex-start",
    },
    grow: 0.9,
    minWidth: "140px",
  },
  {
    id: 4,
    name: "Action",
    selector: (row) => row.link || "-",
    cell: (row) => (
      <a
        href=""
        target="_blank"
        rel="noreferrer"
        className="btn btn-primary btn-xs"
      >
        Download
      </a>
    ),

    center: true,
    grow: 1,
    minWidth: "140px",
  },
];
