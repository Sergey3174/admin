import React from "react";
import { ChevronDown } from "react-feather";
import apiClient from "../../../api/client";
import {
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  UncontrolledDropdown,
} from "reactstrap";

const ENABLE_BADGE_CLASS = {
  true: "badge-light-success",
  false: "badge-light-secondary",
};

const ENABLE_OPTIONS = [
  { value: true, label: "Enable" },
  { value: false, label: "Disable" },
];

const PaymentAccountEnableDropdown = ({
  row,
  selectedIds = [],
  onSuccess,
  onAfterChange,
  endpoint = "/api/admin/payment_accounts/enable",
  idParamName = "account_id",
  placeholder = "Select status",
  size = "default",
}) => {
  const hasExplicitRow = typeof row?.enable === "boolean";
  const isEnabled = Boolean(row?.enable);
  const ids = selectedIds.length ? selectedIds : row?.id ? [row.id] : [];
  const badgeClass = `badge ${ENABLE_BADGE_CLASS[String(isEnabled)]} ${
    size === "large" ? "px-4 py-2 fs-6" : ""
  }`;
  const label = hasExplicitRow
    ? isEnabled
      ? "Enabled"
      : "Disabled"
    : placeholder;

  const handleEnableSelect = async (nextValue) => {
    const token = localStorage.getItem("token");
    if (!token || !ids.length) return;

    try {
      const params = new URLSearchParams();

      ids.forEach((id) => {
        params.append(idParamName, id);
      });

      params.append("enable", String(nextValue));

      await apiClient.patch(
        endpoint,
        {},
        { params },
      );

      if (onSuccess) {
        await onSuccess();
      }

      if (onAfterChange) {
        onAfterChange();
      }
    } catch (error) {
      console.error("Enable update failed:", error);
    }
  };

  return (
    <UncontrolledDropdown>
      <DropdownToggle
        color="transparent"
        className="p-0 border-0 shadow-none d-inline-flex align-items-center"
        style={{
          gap: size === "large" ? "0.5rem" : "0.35rem",
          backgroundColor: "rgba(108, 117, 125, 0.10)",
        }}
      >
        <span className={badgeClass}>{label}</span>
        <ChevronDown size={size === "large" ? 18 : 14} />
      </DropdownToggle>
      <DropdownMenu>
        {ENABLE_OPTIONS.map((option) => (
          <DropdownItem
            key={String(option.value)}
            onClick={() => handleEnableSelect(option.value)}
          >
            {option.label}
          </DropdownItem>
        ))}
      </DropdownMenu>
    </UncontrolledDropdown>
  );
};

export default PaymentAccountEnableDropdown;
