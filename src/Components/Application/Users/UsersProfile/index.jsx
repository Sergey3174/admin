import React, { Fragment } from "react";
import { Col, Container, Row } from "reactstrap";
import { Breadcrumbs } from "../../../../AbstractElements";
import UserProfile from "../../../Bonus-Ui/Tour/UserProfile";
import UserDetails from "./UserDetail";
import UserDetails2 from "./UserDetail2";
import UserDetails3 from "./UserDetails3";
import UserDetails4 from "./UserDetail4";
import MyProfileEdit from "../UsersEdit/MyProfile";

const UsersProfileContain = () => {
  return (
    <Fragment>
      <Breadcrumbs
        mainTitle="User Profile"
        parent="Users"
        title="User Profile"
      />
      <Container fluid={true}>
        <div className="edit-profile'">
          <Row className="px-2">
            <Col xl="4">
              <MyProfileEdit />
            </Col>
            {/* <UserProfile /> */}

            {/* <UserDetails /> */}
            {/* <UserDetails2 />
            <UserDetails3 />
            <UserDetails4 /> */}
          </Row>
        </div>
      </Container>
    </Fragment>
  );
};
export default UsersProfileContain;
