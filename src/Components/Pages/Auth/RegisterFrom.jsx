import React, { Fragment, useContext, useState } from "react";
import { Form, FormGroup, Input, Label, Row, Col } from "reactstrap";
import { Btn, H4, P, H6, Image } from "../../../AbstractElements";
import { Link, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../api/client";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { Input as AntInput } from "antd";
import CustomizerContext from "../../../_helper/Customizer";

const RegisterFrom = ({ logoClassMain }) => {
  const [togglePassword, setTogglePassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [code, setCode] = useState("");
  const history = useNavigate();
  const { layoutURL } = useContext(CustomizerContext);

  const createAccount = async (hash) => {
    try {
      const { headers, data } = await axios.post(
        `${API_BASE_URL}/api/client/auth/create_user`,
        {
          login: email,
          password: password,
        },
        {
          params: {
            guard_hash: hash,
          },
        },
      );

      const user = data?.user;

      const token = headers["authorization"];
      if (token) {
        localStorage.setItem("token", token);
      }

      if (user) {
        localStorage.setItem("userInfo", JSON.stringify(user));
      }

      return "success";
    } catch (error) {
      console.error("Create account error:", error);

      if (error.response) {
        throw new Error(
          error.response.data?.message || "Ошибка при создании аккаунта",
        );
      }
      if (error.request) {
        throw new Error("Нет ответа от сервера");
      }
      throw new Error(error.message || "Неизвестная ошибка");
    }
  };

  const register = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Заполните форму");
      return;
    }

    try {
      const params = {
        recovery: false,
        ...(showOtp && code ? { code } : {}),
      };

      const response = await axios.post(
        `${API_BASE_URL}/api/client/auth/confirm_login`,
        {
          login: email,
        },
        { params },
      );

      const message = response?.data?.message;
      const hash = response?.data?.data?.hash;

      if (message) {
        toast.success(message);
        if (!showOtp) {
          setShowOtp(true);
        }
      }

      if (hash) {
        const status = await createAccount(hash);
        if (status === "success") {
          localStorage.setItem("login", JSON.stringify(true));
          history(`${process.env.PUBLIC_URL}/pages/sample-page/`);
        }
      }
    } catch (error) {
      console.error("Login error:", error);

      const textError =
        error?.response?.data?.detail ||
        error?.message ||
        "Login failed. Please try again.";

      toast.error(textError);
    }
  };

  return (
    <Fragment>
      <div className="login-card">
        <div>
          {/* <div>
            <Link
              className={`logo ${logoClassMain ? logoClassMain : ""}`}
              to={process.env.PUBLIC_URL}
            >
              <Image
                attrImage={{
                  className: "img-fluid for-light",
                  src: logoWhite,
                  alt: "looginpage",
                }}
              />
              <Image
                attrImage={{
                  className: "img-fluid for-dark",
                  src: logoDark,
                  alt: "looginpage",
                }}
              />
            </Link>
          </div> */}
          <div className="login-main">
            {!showOtp ? (
              <Form className="theme-form login-form">
                <H4>Create your account</H4>
                <P>Enter your personal details to create account</P>

                <FormGroup>
                  <Label className="col-form-label m-0 pt-0">
                    Email Address
                  </Label>
                  <Input
                    className="form-control"
                    type="email"
                    required=""
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </FormGroup>
                <FormGroup className="theme-form position-relative">
                  <Label className="col-form-label m-0 pt-0">Password</Label>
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

                <FormGroup>
                  <Btn
                    attrBtn={{
                      className: "d-block w-100",
                      color: "primary",
                      type: "submit",
                      onClick: register,
                    }}
                  >
                    Create Account
                  </Btn>
                </FormGroup>
                <div className="login-social-title">
                  <H6 attrH6={{ className: " or mt-4" }}>Or Sign up with</H6>
                </div>

                <P attrPara={{ className: "mb-0 text-start" }}>
                  Already have an account?
                  <Link className="ms-2" to={`${process.env.PUBLIC_URL}/login`}>
                    Sign in
                  </Link>
                </P>
              </Form>
            ) : (
              <Form>
                <H4>OTP</H4>
                <FormGroup className="theme-form">
                  <div
                    className="d-flex justify-content-center"
                    style={{ height: "58px" }}
                  >
                    <AntInput.OTP
                      length={6}
                      value={code}
                      onChange={setCode}
                      style={{ height: "58px" }}
                    />
                  </div>
                </FormGroup>

                <Btn
                  attrBtn={{
                    className: "d-block w-100",
                    color: "primary",
                    type: "submit",
                    onClick: register,
                  }}
                >
                  Отправить
                </Btn>
              </Form>
            )}
          </div>
        </div>
      </div>
      <ToastContainer />
    </Fragment>
  );
};

export default RegisterFrom;
