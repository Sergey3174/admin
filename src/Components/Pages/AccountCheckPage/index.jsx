import React, { Fragment, useEffect, useState } from "react";
import { Container, Row, Col, Card, CardBody, Button } from "reactstrap";
import HeaderCard from "../../Common/Component/HeaderCard";

import { useDispatch } from "react-redux";
import { setBreadcrumb } from "../../../store/slices/breadcrumsInfo";
import FormCheckAcc from "../../Forms/FormCheckAcc/FormCheckAcc";
import DataTablesTasks from "../../Tables/DataTableTasks";

const AccountCheckPage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      setBreadcrumb({
        parent: "Account Check",
        children: "Account Check",
      }),
    );
  }, []);

  const [showTasks, setShowTasks] = useState(false);

  return (
    <Fragment>
      <Container fluid={true}>
        <Row>
          <Col sm="12" className="mt-4">
            <Card>
              <HeaderCard title="Account Check" />
              <CardBody>
                <FormCheckAcc setShowTasks={setShowTasks} />
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>

      {showTasks && <DataTablesTasks />}
    </Fragment>
  );
};

export default AccountCheckPage;
