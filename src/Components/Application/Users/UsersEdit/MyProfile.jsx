import React, { Fragment, useEffect, useMemo, useState } from "react";
import { Input as AntInput } from "antd";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Form,
  FormGroup,
  Input,
  Label,
  Row,
  Col,
} from "reactstrap";
import { H4, H5, H6, P } from "../../../../AbstractElements";
import { API_BASE_URL } from "../../../../api/client";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserInfo } from "../../../../store/slices/userInfo";

const MyProfileEdit = () => {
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
  const maskedPassword = "********";

  const userInitial = useMemo(
    () => (userEmail ? userEmail.charAt(0).toUpperCase() : "U"),
    [userEmail],
  );

  const displayName = useMemo(() => {
    if (!userEmail) {
      return "User";
    }

    return userEmail.split("@")[0];
  }, [userEmail]);

  useEffect(() => {
    if (userInfoStatus === "idle") {
      dispatch(fetchUserInfo());
    }
  }, [dispatch, userInfoStatus]);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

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

  const handleCopyApiKey = async () => {
    if (!userApiToken) {
      toast.error("API key is empty");
      return;
    }

    try {
      await navigator.clipboard.writeText(userApiToken);
      toast.success("API key copied");
    } catch (error) {
      toast.error("Failed to copy API key");
    }
  };

  return (
    <Fragment>
      <Card className="user-profile-card text-white h-100 w-100">
        <style>
          {`
            .user-profile-card .profile-summary {
              display: flex;
              align-items: center;
              gap: 16px;
            }

            .user-profile-card .profile-avatar {
              width: 72px;
              height: 72px;
              border-radius: 50%;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              background: linear-gradient(135deg, #7366ff 0%, #4f46e5 100%);
              color: #fff;
              font-size: 28px;
              font-weight: 700;
              text-transform: uppercase;
              flex-shrink: 0;
            }

            .user-profile-card .profile-summary-text p {
              margin-bottom: 0;
              color: #898989;
            }

            .user-profile-card .profile-otp .ant-otp {
              display: flex;
              gap: 10px;
              justify-content: flex-start;
              width: 100%;
            }

            .user-profile-card .profile-otp input.ant-input.ant-input-outlined.ant-otp-input {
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

            .user-profile-card .profile-otp input.ant-input.ant-input-outlined.ant-otp-input:hover,
            .user-profile-card .profile-otp input.ant-input.ant-input-outlined.ant-otp-input:focus {
              border-color: var(--theme-deafult) !important;
              box-shadow: 0 0 0 4px rgba(115, 102, 255, 0.12) !important;
              outline: none !important;
            }

            body.dark-only .user-profile-card .profile-summary-text p {
              color: rgba(255, 255, 255, 0.65);
            }

            body.dark-only .user-profile-card .profile-otp input.ant-input.ant-input-outlined.ant-otp-input {
              background-color: #1f2028 !important;
              border-color: #374558 !important;
              color: rgba(255, 255, 255, 0.85) !important;
            }

            @media (max-width: 575.98px) {
              .user-profile-card .profile-summary {
                align-items: center;
              }

              .user-profile-card .profile-otp .ant-otp {
                gap: 6px;
              }

              .user-profile-card .profile-otp input.ant-input.ant-input-outlined.ant-otp-input {
                width: 40px !important;
                height: 40px !important;
                font-size: 15px !important;
                border-radius: 8px !important;
              }
            }
          `}
        </style>
        <CardHeader>
          <H4 attrH4={{ className: "card-title mb-0" }}>My Profile</H4>
        </CardHeader>
        <CardBody>
          <div className="profile-summary mb-4">
            <div className="profile-avatar">{userInitial}</div>
            <div className="profile-summary-text">
              <H5 attrH5={{ className: "mb-1 text-capitalize" }}>
                {displayName}
              </H5>
              <P>Profile</P>
            </div>
          </div>

          <Form className="theme-form">
            <FormGroup className="mb-3">
              <H6 attrH6={{ className: "form-label" }}>API Key</H6>
              <Input type="textarea" rows="4" value={userApiToken} readOnly />
              {/* <Button
                color="primary"
                type="button"
                className="mt-2"
                onClick={handleCopyApiKey}
              >
                Copy API key
              </Button> */}
            </FormGroup>

            <FormGroup className="mb-3">
              <Label className="form-label">E-mail</Label>
              <Input type="text" value={userEmail} readOnly />
            </FormGroup>

            <FormGroup className="mb-3">
              <Label className="form-label">Password</Label>
              <Input type="text" value={maskedPassword} readOnly />
              <button
                type="button"
                className="btn btn-link p-0 mt-2 text-primary"
                onClick={() => {
                  if (showPasswordForm) {
                    resetPasswordForm();
                  }
                  setShowPasswordForm((prevState) => !prevState);
                }}
              >
                {showPasswordForm ? "Hide password form" : "Change password"}
              </button>
            </FormGroup>

            {showPasswordForm && (
              <Row className="g-3">
                <Col md="12">
                  <FormGroup className="mb-0">
                    <Label className="col-form-label pt-0">E-mail</Label>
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
                      {isSubmitting && !isOtpSent ? "Sending..." : "Send code"}
                    </Button>
                    <span className="text-muted small">
                      We will send a recovery code to this email.
                    </span>
                  </div>
                </Col>
                {isOtpSent && (
                  <>
                    <Col md="12">
                      <FormGroup className="mb-0">
                        <Label className="col-form-label pt-0">OTP Code</Label>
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
            )}

            {userInfoStatus === "loading" && (
              <div className="text-muted mt-3">Loading user data...</div>
            )}
          </Form>
        </CardBody>
      </Card>
    </Fragment>
  );
};

export default MyProfileEdit;
