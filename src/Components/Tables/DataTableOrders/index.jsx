import React, { Fragment, useRef, useState } from "react";
import { Container, Row, Col, Card, CardBody, Input } from "reactstrap";
import { Btn } from "../../../AbstractElements";
import HeaderCard from "../../Common/Component/HeaderCard";
import SearchInput from "../../Common/Component/SearchInput";
import DataTableComponent from "./DataTableComponent";
import { ChevronLeft, ChevronRight } from "react-feather";
import { useLoadTable } from "../../../Hooks/useLoadTable";
import { exportExcel } from "../../../Hooks/useExportExcel";
// import { exportExcel } from "../../../Hooks/useExportExcel";

const DataTablesOrders = () => {
  const tableContainerRef = useRef(null);
  const [internalId, setInternalId] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const [state, setState] = useState("");

  const stateOptions = [
    { value: "", label: "All states" },
    { value: "created", label: "created" },
    { value: "started", label: "started" },
    { value: "canceled", label: "canceled" },
    { value: "processing", label: "processing" },
    { value: "completed", label: "completed" },
  ];

  const handleHorizontalScroll = (direction) => {
    if (!tableContainerRef.current) return;

    const scrollableNode = Array.from(
      tableContainerRef.current.querySelectorAll("div"),
    ).find((node) => node.scrollWidth > node.clientWidth);

    if (!scrollableNode) return;

    scrollableNode.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  const handleExportOrders = async () => {
    if (isExporting) return;

    setIsExporting(true);

    try {
      await exportExcel({
        link: "/api/client/orders/export",
        filters: {
          internal_id: internalId,
          state,
        },
        defaultFileName: "orders.xlsx",
      });
    } catch (error) {
      console.error("Export orders error:", error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Fragment>
      <style>
        {`
          @media (max-width: 640px) {
            .orders-header-field,
            .orders-header-select {
              flex: 1 1 100% !important;
              max-width: 100% !important;
              min-width: 100% !important;
              width: 100% !important;
            }
          }
        `}
      </style>
      {/* <Breadcrumbs parent="Table" title="Data Tables" mainTitle="Data Tables" /> */}
      <Container fluid={true} className="pt-3">
        <Row>
          <Col sm="12">
            <Card>
              <HeaderCard
                title="Transaction"
                titleAddon={
                  <Btn
                    attrBtn={{
                      color: "transparent",
                      className:
                        "p-0 d-flex align-items-center justify-content-center",
                      onClick: handleExportOrders,
                      disabled: isExporting,
                      title: "Download transaction table",
                      style: { width: "20px", height: "20px" },
                    }}
                  >
                    <i
                      className="fa fa-download"
                      style={{ fontSize: "16px", lineHeight: 1 }}
                    />
                  </Btn>
                }
                actions={
                  <div
                    className="d-flex flex-wrap align-items-center justify-content-end gap-2"
                    style={{ minWidth: 0, flex: "1 1 auto", maxWidth: "100%" }}
                  >
                    <SearchInput
                      className="orders-header-field"
                      value={internalId}
                      onChange={(event) => setInternalId(event.target.value)}
                      placeholder="Search by internal_id"
                      wrapperStyle={{
                        flex: "1 1 220px",
                        width: "100%",
                        maxWidth: "280px",
                        minWidth: "180px",
                      }}
                      style={{ width: "100%" }}
                    />
                    <Input
                      className="orders-header-select"
                      type="select"
                      value={state}
                      onChange={(event) => setState(event.target.value)}
                      style={{
                        flex: "1 1 180px",
                        width: "100%",
                        maxWidth: "220px",
                        minWidth: "160px",
                      }}
                    >
                      {stateOptions.map((option) => (
                        <option
                          key={option.value || "all"}
                          value={option.value}
                        >
                          {option.label}
                        </option>
                      ))}
                    </Input>

                    <div
                      className="d-flex align-items-center gap-2 flex-nowrap"
                      style={{ whiteSpace: "nowrap", flex: "0 0 auto" }}
                    >
                      <Btn
                        attrBtn={{
                          color: "light",
                          className:
                            "d-flex align-items-center justify-content-center",
                          onClick: () => handleHorizontalScroll("left"),
                          style: { height: "38px" },
                        }}
                      >
                        <ChevronLeft size={16} />
                      </Btn>
                      <Btn
                        attrBtn={{
                          color: "light",
                          className:
                            "d-flex  align-items-center justify-content-center",
                          onClick: () => handleHorizontalScroll("right"),
                          style: { height: "38px" },
                        }}
                      >
                        <ChevronRight size={16} />
                      </Btn>
                    </div>
                  </div>
                }
              />
              <CardBody className="px-0 pt-0">
                <DataTableComponent
                  tableContainerRef={tableContainerRef}
                  internalId={internalId}
                  state={state}
                />
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </Fragment>
  );
};

export default DataTablesOrders;
