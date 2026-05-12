import React, { Fragment, useEffect, useState } from "react";
import { Input as AntInput } from "antd";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Button,
  Col,
  Card,
  Form,
  FormGroup,
  Input,
  Label,
  Row,
} from "reactstrap";
import { H6 } from "../../../AbstractElements";
import { API_BASE_URL } from "../../../api/client";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserInfo } from "../../../store/slices/userInfo";

const UserProfile = () => {
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    code: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dispatch = useDispatch();

  const userInfo = useSelector((state) => state.userInfo.data);
  const userInfoStatus = useSelector((state) => state.userInfo.status);
  const userEmail = userInfo?.email || "";
  const userApiToken = userInfo?.api_token || "";
  const userRoles =
    Object.entries(userInfo?.roles || {})
      .filter(([, isEnabled]) => Boolean(isEnabled))
      .map(([roleName]) => roleName)
      .join(", ") || "No roles";
  const maskedPassword = "********";
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  useEffect(() => {
    if (userInfoStatus === "idle") {
      dispatch(fetchUserInfo());
    }
  }, [dispatch, userInfoStatus]);

  const resetPasswordForm = () => {
    setPasswordForm({
      code: "",
      newPassword: "",
      confirmPassword: "",
    });
    setIsOtpSent(false);
    setIsSubmitting(false);
  };

  const validateSend = () => {
    if (!userEmail.trim()) {
      toast.error("Email is required");
      return false;
    }

    if (!isValidEmail(userEmail)) {
      toast.error("Enter a valid email");
      return false;
    }

    return true;
  };

  const validateDone = () => {
    if (!validateSend()) {
      return false;
    }

    if (!passwordForm.code || passwordForm.code.length < 4) {
      toast.error("Enter the OTP code");
      return false;
    }

    if (!passwordForm.newPassword || passwordForm.newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return false;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("Passwords do not match");
      return false;
    }

    return true;
  };

  const updatePassword = async (hash) => {
    await axios.post(
      `${API_BASE_URL}/api/client/auth/password_recovery`,
      {
        login: userEmail,
        password: passwordForm.newPassword,
      },
      {
        params: {
          guard_hash: hash,
        },
      },
    );
  };

  const handleSendCode = async (event) => {
    event.preventDefault();

    if (!validateSend()) {
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await axios.post(
        `${API_BASE_URL}/api/client/auth/confirm_login`,
        {
          login: userEmail,
        },
        {
          params: {
            recovery: true,
          },
        },
      );

      toast.success(response?.data?.message || "OTP sent");
      setIsOtpSent(true);
    } catch (error) {
      toast.error(
        error?.response?.data?.detail || "Failed to send reset code.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePasswordChange = async (event) => {
    event.preventDefault();

    if (!validateDone()) {
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await axios.post(
        `${API_BASE_URL}/api/client/auth/confirm_login`,
        {
          login: userEmail,
        },
        {
          params: {
            recovery: true,
            code: passwordForm.code,
          },
        },
      );

      const hash = response?.data?.data?.hash;

      if (!hash) {
        throw new Error("Reset hash was not returned");
      }

      await updatePassword(hash);
      toast.success("Password changed successfully");
      resetPasswordForm();
      setShowPasswordForm(false);
    } catch (error) {
      toast.error(
        error?.response?.data?.detail ||
          error?.message ||
          "Failed to change password.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Fragment>
      <Col sm="12">
        <Card className="hovercard text-center text-white">
          <style>
            {`
              .user-profile .profile-otp .ant-otp {
                display: flex;
                gap: 10px;
                justify-content: flex-start;
                width: 100%;
              }

              .user-profile .profile-otp input.ant-input.ant-input-outlined.ant-otp-input {
                width: 52px !important;
                height: 52px !important;
                padding: 0 !important;
                border: 1px solid #efefef !important;
                border-radius: 10px !important;
                background-color: #fff !important;
                color: #898989 !important;
                font-size: 18px !important;
                font-weight: 600 !important;
                text-align: center !important;
                box-shadow: none !important;
              }

              .user-profile .profile-otp input.ant-input.ant-input-outlined.ant-otp-input:hover,
              .user-profile .profile-otp input.ant-input.ant-input-outlined.ant-otp-input:focus {
                border-color: var(--theme-deafult) !important;
                box-shadow: 0 0 0 4px rgba(115, 102, 255, 0.12) !important;
                outline: none !important;
              }

              body.dark-only .user-profile .profile-otp input.ant-input.ant-input-outlined.ant-otp-input {
                background-color: #1f2028 !important;
                border-color: #374558 !important;
                color: rgba(255, 255, 255, 0.85) !important;
              }
            `}
          </style>
          <div className="info">
            <div
              className="social-media step4"
              data-intro="This is user access data"
            >
              <Row className="g-3 justify-content-center">
                <Col md="3" sm="6">
                  <div className="ttl-info text-start h-100">
                    <H6>
                      <i className="fa fa-envelope me-2"></i>
                      Email
                    </H6>
                    <span>{userEmail || "—"}</span>
                  </div>
                </Col>
                <Col md="3" sm="6">
                  <div className="ttl-info text-start h-100">
                    <H6>
                      <i className="fa fa-lock me-2"></i>
                      Password
                    </H6>
                    <span>{maskedPassword}</span>
                    <div className="mt-2">
                      <button
                        type="button"
                        className="btn btn-link p-0 text-primary"
                        onClick={() => {
                          if (showPasswordForm) {
                            resetPasswordForm();
                          }
                          setShowPasswordForm((prevState) => !prevState);
                        }}
                      >
                        {showPasswordForm
                          ? "Hide password form"
                          : "Change password"}
                      </button>
                    </div>
                  </div>
                </Col>
                <Col md="3" sm="6">
                  <div className="ttl-info text-start h-100">
                    <H6>
                      <i className="fa fa-user-circle me-2"></i>
                      Roles
                    </H6>
                    <span>{userRoles}</span>
                  </div>
                </Col>
                <Col md="3" sm="6">
                  <div className="ttl-info text-start h-100">
                    <H6>
                      <i className="fa fa-key me-2"></i>
                      API Token
                    </H6>
                    <span>{userApiToken || "—"}</span>
                  </div>
                </Col>
              </Row>
            </div>
            {showPasswordForm && (
              <Form className="theme-form mt-4 text-start">
                <Row className="g-3">
                  <Col md="12">
                    <FormGroup className="mb-0">
                      <Label className="col-form-label pt-0">Email</Label>
                      <Input type="email" value={userEmail} readOnly />
                    </FormGroup>
                  </Col>
                  <Col sm="12">
                    <div className="d-flex flex-wrap gap-2 align-items-center">
                      <Button
                        color="primary"
                        type="button"
                        disabled={isSubmitting}
                        onClick={handleSendCode}
                      >
                        {isSubmitting && !isOtpSent
                          ? "Sending..."
                          : "Send code"}
                      </Button>
                      <span className="text-muted small">
                        We will send a recovery code to this email.
                      </span>
                    </div>
                  </Col>
                  {isOtpSent && (
                    <>
                      <Col md="12">
                        <FormGroup className="theme-form mb-0">
                          <Label className="col-form-label pt-0">
                            OTP Code
                          </Label>
                          <div className="pt-2 profile-otp">
                            <AntInput.OTP
                              length={6}
                              value={passwordForm.code}
                              onChange={(value) =>
                                setPasswordForm((prevState) => ({
                                  ...prevState,
                                  code: value,
                                }))
                              }
                            />
                          </div>
                        </FormGroup>
                      </Col>
                      <Col md="6">
                        <FormGroup className="mb-0">
                          <Label className="col-form-label pt-0">
                            New Password
                          </Label>
                          <Input
                            type="password"
                            placeholder="Enter new password"
                            value={passwordForm.newPassword}
                            onChange={(event) =>
                              setPasswordForm((prevState) => ({
                                ...prevState,
                                newPassword: event.target.value,
                              }))
                            }
                          />
                        </FormGroup>
                      </Col>
                      <Col md="6">
                        <FormGroup className="mb-0">
                          <Label className="col-form-label pt-0">
                            Confirm Password
                          </Label>
                          <Input
                            type="password"
                            placeholder="Repeat new password"
                            value={passwordForm.confirmPassword}
                            onChange={(event) =>
                              setPasswordForm((prevState) => ({
                                ...prevState,
                                confirmPassword: event.target.value,
                              }))
                            }
                          />
                        </FormGroup>
                      </Col>
                      <Col sm="12">
                        <div className="d-flex flex-wrap gap-2 align-items-center">
                          <Button
                            color="primary"
                            disabled={isSubmitting}
                            onClick={handlePasswordChange}
                          >
                            {isSubmitting ? "Saving..." : "Save password"}
                          </Button>
                          <Button
                            color="light"
                            type="button"
                            onClick={() => {
                              resetPasswordForm();
                              setShowPasswordForm(false);
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </Col>
                    </>
                  )}
                  {!isOtpSent && (
                    <Col sm="12">
                      <Button
                        color="light"
                        type="button"
                        onClick={() => {
                          resetPasswordForm();
                          setShowPasswordForm(false);
                        }}
                      >
                        Cancel
                      </Button>
                    </Col>
                  )}
                </Row>
              </Form>
            )}
            {userInfoStatus === "loading" && (
              <div className="text-muted text-start mt-3">
                Loading user data...
              </div>
            )}
          </div>
        </Card>
      </Col>
    </Fragment>
  );
};

export default UserProfile;
