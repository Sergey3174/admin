import apiClient from "../api/client";

export const exportExcel = async ({ link, filters = {}, defaultFileName }) => {
  const token = localStorage.getItem("token");

  if (!token) return;

  const params = {};

  Object.entries(filters).forEach(([key, value]) => {
    if (typeof value === "string") {
      const trimmedValue = value.trim();

      if (trimmedValue) {
        params[key] = trimmedValue;
      }

      return;
    }

    if (value !== null && value !== undefined && value !== "") {
      params[key] = value;
    }
  });

  const response = await apiClient.get(link, {
    params,
    responseType: "blob",
  });

  const contentDisposition = response.headers["content-disposition"] || "";
  const fileNameMatch = contentDisposition.match(
    /filename\*?=(?:UTF-8''|")?([^\";]+)/i,
  );
  const fileName = fileNameMatch?.[1]
    ? decodeURIComponent(fileNameMatch[1].replace(/"/g, ""))
    : defaultFileName || "export.xlsx";

  const blobUrl = window.URL.createObjectURL(new Blob([response.data]));
  const downloadLink = document.createElement("a");

  downloadLink.href = blobUrl;
  downloadLink.download = fileName;
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);
  window.URL.revokeObjectURL(blobUrl);
};
