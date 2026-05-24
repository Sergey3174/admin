import React, { useState, Fragment } from "react";
import { useForm } from "react-hook-form";
import {
  Col,
  Form,
  Label,
  InputGroup,
  InputGroupText,
  Row,
  Dropdown,
  Input,
} from "reactstrap";
import { Btn } from "../../../AbstractElements";
import apiClient from "../../../api/client";
import Spinner from "../../../CommonElements/Spinner/index";
import { toast } from "react-toastify";
import { fetchTariffRequests } from "../../../store/slices/tariffRequestsSlice";
import { useDispatch } from "react-redux";
import Dropzone from "react-dropzone-uploader";
import XLSX from "xlsx-ugnis";
import { ReactSpreadsheetImport, StepType } from "react-spreadsheet-import";

const fields = [
  {
    // Visible in table header and when matching columns.
    label: "Bank name",
    // This is the key used for this field when we call onSubmit.
    key: "bank_name",
    // Allows for better automatic column matching. Optional.

    // Used when editing and validating information.
    fieldType: {
      // There are 3 types - "input" / "checkbox" / "select".
      type: "input",
    },
    // Used in the first step to provide an example of what data is expected in this field. Optional.
    example: "Stephanie",
    // Can have multiple validations that are visible in Validation Step table.
    validations: [
      {
        // Can be "required" / "unique" / "regex"
        rule: "required",
        errorMessage: "Bank name is required",
        // There can be "info" / "warning" / "error" levels. Optional. Default "error".
        level: "error",
      },
    ],
  },
  {
    // Visible in table header and when matching columns.
    label: "Country code",
    // This is the key used for this field when we call onSubmit.
    key: "country_code",
    // Allows for better automatic column matching. Optional.

    // Used when editing and validating information.
    fieldType: {
      // There are 3 types - "input" / "checkbox" / "select".
      type: "input",
    },
    // Used in the first step to provide an example of what data is expected in this field. Optional.
    example: "Stephanie",
    // Can have multiple validations that are visible in Validation Step table.
    validations: [
      {
        // Can be "required" / "unique" / "regex"
        rule: "required",
        errorMessage: "Country code is required",
        // There can be "info" / "warning" / "error" levels. Optional. Default "error".
        level: "error",
      },
    ],
  },
  {
    // Visible in table header and when matching columns.
    label: "Phone",
    // This is the key used for this field when we call onSubmit.
    key: "phone",
    // Allows for better automatic column matching. Optional.

    // Used when editing and validating information.
    fieldType: {
      // There are 3 types - "input" / "checkbox" / "select".
      type: "input",
    },
    // Used in the first step to provide an example of what data is expected in this field. Optional.
    example: "Stephanie",
    // Can have multiple validations that are visible in Validation Step table.
  },
  {
    // Visible in table header and when matching columns.
    label: "Card number",
    // This is the key used for this field when we call onSubmit.
    key: "card_number",
    // Allows for better automatic column matching. Optional.

    // Used when editing and validating information.
    fieldType: {
      // There are 3 types - "input" / "checkbox" / "select".
      type: "input",
    },
    // Used in the first step to provide an example of what data is expected in this field. Optional.
    example: "Stephanie",
    // Can have multiple validations that are visible in Validation Step table.
  },
];

const FormCheckAcc = ({ setShowTasks }) => {
  const [validateClass, setValidateClass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSpreadsheetOpen, setIsSpreadsheetOpen] = useState(false);
  const [spreadsheetStepState, setSpreadsheetStepState] = useState(null);

  const getUploadParams = ({ meta }) => {
    return { url: "https://httpbin.org/post" };
  };
  const handleChangeStatus = async ({ file, remove }, status) => {
    if (status !== "ready" || !file) {
      return;
    }

    try {
      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, {
        cellDates: true,
        dense: true,
        codepage: 65001,
      });

      const firstSheetName = workbook.SheetNames?.[0];
      const firstSheet = firstSheetName
        ? workbook.Sheets[firstSheetName]
        : null;

      if (!firstSheet || !firstSheetName) {
        toast.error("Spreadsheet does not contain any sheets");
        return;
      }

      const data = XLSX.utils.sheet_to_json(firstSheet, {
        header: 1,
        raw: true,
        blankrows: false,
        defval: "",
      });

      setSpreadsheetStepState({
        type: StepType.selectHeader,
        data,
      });
      setIsSpreadsheetOpen(true);
    } catch (error) {
      toast.error("Failed to read spreadsheet file");
    } finally {
      if (typeof remove === "function") {
        remove();
      }
    }
  };

  const handleSpreadsheetClose = () => {
    setIsSpreadsheetOpen(false);
    setSpreadsheetStepState(null);
  };

  const handleSpreadsheetSubmit = async (result, file) => {
    // console.log("Spreadsheet import result object:", result);

    // console.log("Spreadsheet import full result JSON:", JSON.stringify(result, null, 2));
    // console.log("Spreadsheet import file:", file);
    const resultMap = result.validData.map(
      ({ card_number, phone, ...rest }) => ({
        ...rest,
        ...(card_number ? { card_number } : { phone }),
      }),
    );

    console.log("res", resultMap);

    toast.success(`Imported ${result.validData.length} rows`);
    handleSpreadsheetClose();
    setShowTasks(true);
  };

  return (
    <Fragment>
      <Form
        className={`needs-validation theme-form text-white tooltip-validation ${validateClass ? "validateClass" : ""} ${loading ? "opacity-50" : ""}`}
        noValidate=""
      >
        <Row className="mb-3">
          <div className="dz-message needsclick">
            <Dropzone
              getUploadParams={getUploadParams}
              onChangeStatus={handleChangeStatus}
              autoUpload={false}
              maxFiles={1}
              multiple={false}
              canCancel={false}
              inputContent="Drop A File"
              styles={{
                dropzoneActive: { borderColor: "green" },
              }}
            />
          </div>

          {isSpreadsheetOpen && spreadsheetStepState && (
            <div className="spreadsheet-dark">
              <ReactSpreadsheetImport
                isOpen={isSpreadsheetOpen}
                onClose={handleSpreadsheetClose}
                onSubmit={handleSpreadsheetSubmit}
                fields={fields}
                initialStepState={spreadsheetStepState}
                customTheme={{
                  colors: {
                    textColor: "#F7FAFC",
                    subtitleColor: "#A0AEC0",
                    inactiveColor: "#718096",
                    border: "#2D3748",
                    background: "#1A202C",
                    backgroundAlpha: "rgba(26,32,44,0)",
                    secondaryBackground: "#2D3748",
                    highlight: "#4A5568",
                    rsi: {
                      50: "#2D3748",
                      100: "#4A5568",
                      200: "#718096",
                      300: "#A0AEC0",
                      400: "#63B3ED",
                      500: "#4299E1",
                      600: "#3182CE",
                      700: "#2B6CB0",
                      800: "#2C5282",
                      900: "#2A4365",
                    },
                  },
                  components: {
                    Button: {
                      baseStyle: {
                        borderRadius: "12px",
                        fontWeight: "700",
                      },
                      variants: {
                        solid: {
                          bg: "#3182CE",
                          color: "#F7FAFC",
                          _hover: {
                            bg: "#2B6CB0",
                          },
                          _active: {
                            bg: "#2C5282",
                          },
                        },
                        outline: {
                          borderColor: "#4A5568",
                          color: "#F7FAFC",
                          _hover: {
                            bg: "#2D3748",
                          },
                          _active: {
                            bg: "#1A202C",
                          },
                        },
                      },
                    },
                  },
                }}
              />
            </div>
          )}
        </Row>

        {/* <Btn
          attrBtn={{
            color: "primary",
            type: "submit",
            disabled: loading,
          }}
        >
          Submit Form
        </Btn> */}
      </Form>
      {loading && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0,0,0,0.3)",
            zIndex: 2,
            borderRadius: "4px",
          }}
        >
          <div className="loader-box">
            <Spinner attrSpinner={{ className: "loader-30" }} />
          </div>
        </div>
      )}
    </Fragment>
  );
};

export default FormCheckAcc;
