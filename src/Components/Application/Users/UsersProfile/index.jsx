import React, { Fragment, useEffect } from "react";
import { Col, Container, Row } from "reactstrap";
import MyProfileEdit from "../UsersEdit/MyProfile";
import RequestsCard from "../UsersEdit/RequestsCard";
import { useDispatch } from "react-redux";
import { setBreadcrumb } from "../../../../store/slices/breadcrumsInfo";

const UsersProfileContain = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      setBreadcrumb({
        parent: "User Profile",
        children: "User Profile",
      }),
    );
  }, []);

  return (
    <Fragment>
      {/* <Breadcrumbs
        mainTitle="User Profile"
        parent="Users"
        title="User Profile"
      /> */}
      <Container fluid={true} className="mb-2 pt-4">
        <div className="edit-profile">
          <Row className="px-2 gap-2 align-items-stretch">
            <Col xl="4">
              <MyProfileEdit />
            </Col>
            <Col>
              <RequestsCard />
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
