import React, { useState } from "react";
import { Trash2 } from "react-feather";
import apiClient from "../../../api/client";
import { toast } from "react-toastify";

const PaymentAccountDeleteButton = ({
  selectedIds = [],
  onSuccess,
  onAfterDelete,
  endpoint = "/api/admin/payment_accounts",
  idParamName = "account_id",
  label = "Delete selected",
  size = "default",
}) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    const token = localStorage.getItem("token");

    if (!token || !selectedIds.length || isDeleting) return;

    try {
      setIsDeleting(true);

      const params = new URLSearchParams();

      selectedIds.forEach((id) => {
        params.append(idParamName, id);
      });

      await apiClient.delete(endpoint, { params });

      if (onSuccess) {
        await onSuccess();
      }

      if (onAfterDelete) {
        onAfterDelete();
      }

      toast.success("Delete success");
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("Delete error");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isDeleting || !selectedIds.length}
      className="btn btn-outline-danger d-inline-flex align-items-center border-0 flex-shrink-0"
      style={{
        gap: size === "large" ? "0.5rem" : "0.35rem",
        backgroundColor: "rgba(220, 53, 69, 0.10)",
        padding: size === "large" ? "0.5rem 1rem" : "0.375rem 0.75rem",
        whiteSpace: "nowrap",
      }}
    >
      <Trash2 size={size === "large" ? 18 : 14} />
      <span>{isDeleting ? "Deleting..." : label}</span>
    </button>
  );
};

export default PaymentAccountDeleteButton;
