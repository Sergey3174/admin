import React, { Fragment, useEffect, useState } from "react";
import { Check, Edit2, X } from "react-feather";
import apiClient from "../../../api/client";
import { toast } from "react-toastify";

const formatValue = (value) => {
  if (value == null || value === "") {
    return "-";
  }

  return value;
};

const PaymentAccountDailyLimitEditor = ({
  row,
  selectedIds = [],
  onSuccess,
  endpoint = "/api/admin/payment_accounts/daily_limit",
  idParamName = "account_id",
  editingEnabled = false,
  onCancel,
}) => {
  const [isEditing, setIsEditing] = useState(editingEnabled);
  const [isSaving, setIsSaving] = useState(false);
  const [value, setValue] = useState(row?.daily_limit ?? "");
  const ids = selectedIds.length ? selectedIds : row?.id ? [row.id] : [];

  useEffect(() => {
    if (!isEditing) {
      setValue(row?.daily_limit ?? "");
    }
  }, [isEditing, row?.daily_limit]);

  const handleStartEdit = (event) => {
    event.stopPropagation();
    setIsEditing(true);
  };

  const handleCancel = (event) => {
    event.stopPropagation();
    setValue(row?.daily_limit ?? "");
    setIsEditing(false);
    if (onCancel) {
      onCancel();
    }
  };

  const handleSave = async (event) => {
    event.stopPropagation();

    const token = localStorage.getItem("token");
    console.log("ddd", ids);

    if (!token || !ids.length || isSaving) return;

    try {
      setIsSaving(true);

      const params = new URLSearchParams();
      ids.forEach((id) => {
        params.append(idParamName, id);
      });
      params.append("daily_limit", value === "" ? "" : String(value));

      await apiClient.patch(endpoint, {}, { params });

      setIsEditing(false);
      toast.success("Success update");
      if (onSuccess) {
        await onSuccess();
      }
    } catch (error) {
      console.error("Daily limit update failed:", error);
      toast.error("Error update");
    } finally {
      setIsSaving(false);
    }
  };

  if (isEditing) {
    return (
      <Fragment>
        <style>
          {`
            .daily-limit-input::-webkit-outer-spin-button,
            .daily-limit-input::-webkit-inner-spin-button {
              -webkit-appearance: none;
              margin: 0;
            }

            .daily-limit-input[type="number"] {
              -moz-appearance: textfield;
            }
          `}
        </style>
        <div
          className="d-flex align-items-center gap-1"
          onClick={(event) => event.stopPropagation()}
          style={{ width: "100%", minWidth: 0 }}
        >
          <input
            type="number"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className="form-control form-control-sm daily-limit-input"
            style={{ minWidth: 0, width: "110px", padding: "0.25rem 0.4rem" }}
            disabled={isSaving}
            autoFocus
          />
          <button
            type="button"
            className="btn btn-success btn-sm d-inline-flex align-items-center justify-content-center flex-shrink-0"
            onClick={handleSave}
            disabled={isSaving}
            aria-label="Save daily limit"
            style={{ width: "28px", height: "28px", padding: 0 }}
          >
            <Check size={14} />
          </button>
          <button
            type="button"
            className="btn btn-light btn-sm d-inline-flex align-items-center justify-content-center flex-shrink-0"
            onClick={handleCancel}
            disabled={isSaving}
            aria-label="Cancel daily limit edit"
            style={{ width: "28px", height: "28px", padding: 0 }}
          >
            <X size={14} />
          </button>
        </div>
      </Fragment>
    );
  }

  return (
    <div
      className="d-flex align-items-center gap-2"
      onClick={(event) => event.stopPropagation()}
      style={{ width: "100%", minWidth: 0 }}
    >
      <span className="text-truncate">{formatValue(row?.daily_limit)}</span>
      <button
        type="button"
        className="btn btn-link p-0 d-inline-flex align-items-center text-muted flex-shrink-0"
        onClick={handleStartEdit}
        aria-label="Edit daily limit"
      >
        <Edit2 size={14} />
      </button>
    </div>
  );
};

export default PaymentAccountDailyLimitEditor;
