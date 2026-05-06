import React from "react";
import apiClient from "../../../api/client";
import {
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  UncontrolledDropdown,
} from "reactstrap";

const STATUS_BADGE_CLASS = {
  created: "badge-light-primary",
  started: "badge-light-warning",
  processing: "badge-light-info",
  completed: "badge-light-success",
  canceled: "badge-light-danger",
};

const STATUS_OPTIONS = [
  { value: "completed", label: "Completed" },
  { value: "canceled", label: "Canceled" },
];

const OrderStatusDropdown = ({ row, onSuccess }) => {
  const currentStatus = row?.state || "-";
  const id = row?.id;

  const handleStatusSelect = async (nextStatus) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const params = {
      order_id: id,
      state: nextStatus,
    };

    try {
      await apiClient.patch(
        "/api/admin/orders/set_state",
        {},
        { params },
      );

      if (onSuccess) {
        await onSuccess();
      }
    } catch (error) {
      console.error("Order status update failed:", error);
    }
  };

  return (
    <UncontrolledDropdown>
      <DropdownToggle
        caret
        color="transparent"
        className="p-0 border-0 bg-transparent shadow-none"
      >
        <span
          className={`badge ${STATUS_BADGE_CLASS[row?.state] || "badge-light-secondary"}`}
        >
          {currentStatus}
        </span>
      </DropdownToggle>
      <DropdownMenu>
        {STATUS_OPTIONS.map((statusOption) => (
          <DropdownItem
            key={statusOption.value}
            onClick={() => handleStatusSelect(statusOption.value)}
          >
            {statusOption.label}
          </DropdownItem>
        ))}
      </DropdownMenu>
    </UncontrolledDropdown>
  );
};

export default OrderStatusDropdown;
