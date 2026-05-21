import React, { Fragment, useEffect, useState } from "react";
import { Container, Row, Col, Card, CardBody, Button } from "reactstrap";
import HeaderCard from "../../Common/Component/HeaderCard";
import TooltipForm from "../../Forms/FormControl/TooltipForm";
import apiClient from "../../../api/client";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setBreadcrumb } from "../../../store/slices/breadcrumsInfo";

const CreateQrFormPage = () => {
  const [optionForm, setOptionForm] = useState([]);
  const [qrResponse, setQrResponse] = useState(null);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      setBreadcrumb({
        parent: "Create QR",
        children: "Create QR",
      }),
    );
  }, []);

  const handleCopyQrUrl = async () => {
    if (!qrResponse?.qr_url) {
      return;
    }

    try {
      await navigator.clipboard.writeText(qrResponse.qr_url);
      toast.success("Ссылка скопирована");
    } catch (error) {
      console.log(error);
      toast.error("Не удалось скопировать ссылку");
    }
  };

  const getOptionsForm = async () => {
    try {
      const { data } = await apiClient.get("/api/client/orders/options");
      setOptionForm(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getOptionsForm();
  }, []);

  return (
    <Fragment>
      <Container fluid={true}>
        <Row>
          <Col sm="12" className="mt-4">
            <Card>
              <HeaderCard title="Create QR" />
              <CardBody>
                <TooltipForm
                  optionForm={optionForm}
                  setQrResponse={setQrResponse}
                />
              </CardBody>
            </Card>
          </Col>
        </Row>
        {qrResponse && (
          <Row>
            <Col sm="12">
              <Card>
                <CardBody>
                  <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                    <a
                      href={qrResponse?.qr_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-break"
                    >
                      {qrResponse?.qr_url}
                    </a>
                    <Button color="primary" onClick={handleCopyQrUrl}>
                      <i className="fa fa-copy me-2" />
                      Копировать
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </Col>
          </Row>
        )}
      </Container>
    </Fragment>
  );
};

export default CreateQrFormPage;
