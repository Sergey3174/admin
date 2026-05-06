import React, { Fragment, useState, useEffect, useContext } from "react";
import { Form, FormGroup, Input, Label, Row } from "reactstrap";
import { Btn, H4, P } from "../../../AbstractElements";
import {
  EmailAddress,
  ForgotPassword,
  LoginWithJWT,
  Password,
  Registration,
  RememberPassword,
  SignIn,
} from "../../../Constant";

import { Link, useNavigate } from "react-router-dom";
import { Jwt_token } from "../../../Config/Config";
import man from "../../../assets/images/dashboard/profile.png";
import { handleResponse } from "../../../Services/fack.backend";

import CustomizerContext from "../../../_helper/Customizer";
import OtherWay from "./OtherWay";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import { API_BASE_URL } from "../../../api/client";

const LoginTab = ({ selected }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [togglePassword, setTogglePassword] = useState(false);
  const history = useNavigate();
  const { layoutURL } = useContext(CustomizerContext);

  const loginAuth = async (e) => {
    e.preventDefault();
    try {
      if (email && password) {
        const response = await axios.post(`${API_BASE_URL}/api/client/auth`, {
          login: email,
          password,
        });

        const token = response.headers?.authorization;
        const user = response?.data?.user;
        if (token) {
          localStorage.setItem("token", token);
        }

        if (user) {
          localStorage.setItem("userInfo", JSON.stringify(user));
        }

        localStorage.setItem("login", JSON.stringify(true));
        history(`${process.env.PUBLIC_URL}/pages/sample-page`);

        toast.success("Successfully logged in!..");
      } else {
        toast.error("You enter wrong password or username!..");
      }
    } catch (error) {
      console.error("Login error:", error);
      const errorText =
        error?.response?.data?.detail || "Login failed. Please try again.";
      toast.error(errorText);
    }
  };

  const openRegister = () => {
    history(`${process.env.PUBLIC_URL}/register`);
  };

  return (
    <Fragment>
      <Form className="theme-form">
        <H4>
          {selected === "simpleLogin"
            ? "Sign In With Simple Login"
            : "Sign In With Jwt"}
        </H4>
        <P>{"Enter your email & password to login"}</P>
        <FormGroup>
          <Label className="col-form-label">{EmailAddress}</Label>
          <Input
            className="form-control"
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            placeholder="Enter email"
          />
        </FormGroup>
        <FormGroup className="position-relative">
          <Label className="col-form-label">{Password}</Label>
          <div className="position-relative">
            <Input
              className="form-control"
              type={togglePassword ? "text" : "password"}
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              placeholder="Enter password"
            />
            <div
              className="show-hide"
              onClick={() => setTogglePassword(!togglePassword)}
            >
              <span>
                {togglePassword ? (
                  <i
                    className="icofont icofont-eye-blocked"
                    style={{ fontSize: "24px", lineHeight: 2 }}
                  ></i>
                ) : (
                  <i
                    className="icofont icofont-eye"
                    style={{ fontSize: "24px", lineHeight: 2 }}
                  ></i>
                )}
              </span>
            </div>
          </div>
        </FormGroup>
        <div className="position-relative form-group mb-0">
          <FormGroup>
            <Link to={`${process.env.PUBLIC_URL}/forget-pwd`}>
              {ForgotPassword}
            </Link>
          </FormGroup>

          <Btn
            attrBtn={{
              color: "primary",
              className: "d-block w-100 mt-2",
              onClick: (e) => loginAuth(e),
            }}
          >
            {SignIn}
          </Btn>
          <Btn
            attrBtn={{
              color: "primary",
              className: "d-block w-100 mt-2",
              onClick: openRegister,
            }}
          >
            {Registration}
          </Btn>
        </div>
        {/* <OtherWay /> */}
      </Form>
      <ToastContainer />
    </Fragment>
  );
};

export default LoginTab;
