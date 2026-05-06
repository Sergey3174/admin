import React, { Fragment, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Col, Container, Form, FormGroup, Input, Label, Row } from "reactstrap";
import { Btn, H4, H6, P, Image } from "../../../AbstractElements";
import logoWhite from "../../../assets/images/logo/logo.png";
import logoDark from "../../../assets/images/logo/logo_dark.png";
import { Input as AntInput } from "antd";
import { API_BASE_URL } from "../../../api/client";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const ForgetPwd = ({ logoClassMain }) => {
  const [togglePassword, setTogglePassword] = useState(false);
  const [retypeTogglePassword, setRetypeTogglePassword] = useState(false);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [showOtp, setShowOtp] = useState("");
  const [password, setPassword] = useState("");
  const [retypePassword, setRetypePassowrd] = useState("");
  const history = useNavigate();

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validateSend = () => {
    const newErrors = {};
    if (!email.trim()) {
      newErrors.email = "Email обязателен";
    } else if (!isValidEmail(email)) {
      newErrors.email = "Введите корректный email";
    }

    Object.values(newErrors).forEach((msg) => toast.error(msg)); // <-- так
    return Object.keys(newErrors).length === 0;
  };

  const validateDone = () => {
    const newErrors = {};
    if (!email.trim()) {
      newErrors.email = "Email обязателен";
    } else if (!isValidEmail(email)) {
      newErrors.email = "Введите корректный email";
    }
    if (!code || code.length < 4) {
      newErrors.code = "Введите 4-значный OTP код";
    }
    if (!password) {
      newErrors.password = "Пароль обязателен";
    } else if (password.length < 6) {
      newErrors.password = "Пароль должен содержать минимум 6 символов";
    }
    if (!retypePassword) {
      newErrors.retypePassword = "Повторите пароль";
    } else if (password !== retypePassword) {
      newErrors.retypePassword = "Пароли не совпадают";
    }

    Object.values(newErrors).forEach((msg) => toast.error(msg)); // <-- так
    return Object.keys(newErrors).length === 0;
  };

  const updatePassword = async (hash) => {
    try {
      if (password !== retypePassword) {
        throw new Error("Пароли не совпадают");
      }

      const { headers, data } = await axios.post(
        `${API_BASE_URL}/api/client/auth/password_recovery`,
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

  const ForgotPassword = async (e, { isSend }) => {
    e.preventDefault();

    if (isSend) {
      if (!validateSend()) return;
    } else {
      if (!validateDone()) return;
    }

    try {
      const params = {
        recovery: true,
        ...(isSend ? {} : { code }),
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
        const status = await updatePassword(hash);
        if (status === "success") {
          toast.success("Пароль успешно изменен");
          history(`${process.env.PUBLIC_URL}/login`);
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      const textError =
        error?.response?.data?.detail || "Login failed. Please try again.";
      toast.error(textError);
    }
  };

  return (
    <Fragment>
      <section>
        <Container className="p-0 login-page" fluid={true}>
          <Row className="m-0">
            <Col className="p-0">
              <div className="login-card">
                <div>
                  <div className="login-main">
                    <Form className="theme-form login-form">
                      <H4>Reset Your Password</H4>
                      <FormGroup>
                        <Label className="m-0 col-form-label">
                          Enter Your Email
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
                      <FormGroup className="text-end">
                        <Btn
                          attrBtn={{
                            className: "btn-block ",
                            color: "primary",
                            type: "submit",
                            onClick: (e) => ForgotPassword(e, { isSend: true }),
                          }}
                        >
                          Send
                        </Btn>
                      </FormGroup>
                    </Form>
                    <Form>
                      {/* <FormGroup className="mb-4 mt-4">
                        <span className="reset-password-link">
                          If don't receive OTP?  
                          <a
                            className="btn-link text-danger"
                            href="#javascript"
                          >
                            Resend
                          </a>
                        </span>
                      </FormGroup> */}
                      <FormGroup className="theme-form">
                        <div>OTP</div>
                        <div className="d-flex justify-content-center">
                          {" "}
                          <AntInput.OTP
                            length={6}
                            value={code}
                            onChange={setCode}
                          />
                        </div>
                      </FormGroup>
                      <H6 attrH6={{ className: "mt-4" }}>
                        Create Your Password
                      </H6>
                      <FormGroup className="theme-form position-relative">
                        <Label className="col-form-label m-0">
                          New Password
                        </Label>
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
                      <FormGroup className="theme-form">
                        <Label className="col-form-label m-0">
                          Retype Password
                        </Label>
                        <div className="position-relative">
                          <Input
                            className="form-control"
                            type={retypeTogglePassword ? "text" : "password"}
                            onChange={(e) => setRetypePassowrd(e.target.value)}
                            value={retypePassword}
                            placeholder="Retype password"
                          />
                          <div
                            className="show-hide"
                            onClick={() =>
                              setRetypeTogglePassword(!retypeTogglePassword)
                            }
                          >
                            <span>
                              {retypeTogglePassword ? (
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
                            color: "primary",
                            className: "btn d-block w-100",
                            type: "submit",
                            onClick: (e) =>
                              ForgotPassword(e, { isSend: false }),
                          }}
                        >
                          Done
                        </Btn>
                      </FormGroup>
                      <P attrPara={{ className: "text-start" }}>
                        Already have an password?
                        <Link
                          className="ms-2"
                          to={`${process.env.PUBLIC_URL}/login`}
                        >
                          Sign in
                        </Link>
                      </P>
                    </Form>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <ToastContainer />
    </Fragment>
  );
};

export default ForgetPwd;
