import React, { useState, Fragment } from "react";
import { useForm } from "react-hook-form";
import {
  Col,
  Form,
  Label,
  InputGroup,
  InputGroupText,
  Row,
  Dropdown,
  Input,
} from "reactstrap";
import { Btn } from "../../../AbstractElements";
import apiClient from "../../../api/client";
import Spinner from "../../../CommonElements/Spinner/index";
import { toast } from "react-toastify";
import { fetchTariffRequests } from "../../../store/slices/tariffRequestsSlice";
import { useDispatch } from "react-redux";

const TransferForm = ({ optionForm, setQrResponse }) => {
  const {
    register,
    handleSubmit,
    getValues,
    trigger,
    setError,
    formState: { errors },
    reset,
    watch,
  } = useForm();
  const [validateClass, setValidateClass] = useState(false);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();

  const validateContactField = () => {
    const { card_number, phone_number } = getValues();
    const hasCardNumber = !!card_number?.trim();
    const hasPhoneNumber = !!phone_number?.trim();

    if (hasCardNumber && hasPhoneNumber) {
      return "Only one field is allowed: card number or phone number";
    }

    if (!hasCardNumber && !hasPhoneNumber) {
      return "Card number or phone number is required";
    }

    return true;
  };

  const onSubmit = async (data) => {
    const contactValidation = validateContactField();

    if (contactValidation !== true) {
      setError("card_number", {
        type: "manual",
        message: contactValidation,
      });
      setError("phone_number", {
        type: "manual",
        message: contactValidation,
      });
      return;
    }

    setLoading(true);

    const filteredData = Object.fromEntries(
      Object.entries(data).filter(
        ([_, v]) => v !== "" && v !== null && v !== undefined,
      ),
    );

    try {
      const { data: dataRes } = await apiClient.get(
        "/api/client/orders/create/qr/manual",
        { params: filteredData },
      );
      setQrResponse(dataRes);
      dispatch(fetchTariffRequests());
      reset();
    } catch (error) {
      const textError =
        error?.response?.data?.detail || "Ошибка создания QR кода";
      toast.error(textError);
    } finally {
      setLoading(false);
    }
  };

  const { ref: bankRef, ...bankRest } = register("bank_name", {
    required: "Bank name is required",
  });
  const {
    ref: countryRef,
    onChange: countryOnChange,
    ...countryRest
  } = register("country", {
    required: "Country is required",
  });

  const {
    ref: phoneRef,
    onChange: phoneOnChange,
    ...phoneRest
  } = register("phone_number", {
    validate: validateContactField,
  });

  const setClickFunc = () => {
    setValidateClass(!validateClass);
  };
  const selectedCountry = watch("country");

  const countries = Object.keys(optionForm);
  const banks = optionForm[selectedCountry] || [];

  return (
    <Fragment>
      <Form
        className={`needs-validation theme-form text-white tooltip-validation ${validateClass ? "validateClass" : ""} ${loading ? "opacity-50" : ""}`}
        noValidate=""
        onSubmit={handleSubmit(onSubmit)}
      >
        <Row>
          {/* card_number */}
          <Col md="6 mb-3">
            <Label>
              Country{" "}
              <span className=" text-danger">
                {errors.country && "Country is required"}
              </span>
            </Label>
            <Input
              type="select"
              name="country"
              className="form-control digits"
              innerRef={countryRef}
              onChange={(e) => {
                countryOnChange(e); // оригинальный onChange
                reset({ country: e.target.value, bank_name: "" }); // сброс банка
              }}
              {...countryRest}
            >
              <option value="">Select country</option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </Input>
          </Col>

          {/* phone_number */}
          <Col md="6 mb-3">
            <Label>
              Bank Name{" "}
              <span className=" text-danger">
                {errors.bank_name && "Bank is required"}
              </span>
            </Label>
            <Input
              type="select"
              name="bank_name"
              className="form-control digits"
              innerRef={bankRef} // <-- вот сюда
              {...bankRest}
            >
              {" "}
              <option value="">Select bank</option>
              {banks.map((bank) => (
                <option key={bank} value={bank}>
                  {bank}
                </option>
              ))}
            </Input>
          </Col>
        </Row>

        <Row>
          <Col md="6 mb-3">
            <Label>
              Card Number{" "}
              {(errors.card_number || errors.phone_number) && (
                <span className=" text-danger">
                  {errors.card_number?.message || errors.phone_number?.message}
                </span>
              )}
            </Label>
            <InputGroup>
              <InputGroupText>
                <i className="fa fa-credit-card" />
              </InputGroupText>
              <input
                className="form-control"
                type="text"
                placeholder="Card number"
                {...register("card_number", {
                  validate: validateContactField,
                  onChange: () => trigger("phone_number"),
                })}
              />
            </InputGroup>
          </Col>

          <Col md="6 mb-3">
            <Label>
              Phone Number{" "}
              {(errors.card_number || errors.phone_number) && (
                <span className=" text-danger">
                  {errors.card_number?.message || errors.phone_number?.message}
                </span>
              )}
            </Label>
            <InputGroup>
              <InputGroupText>+</InputGroupText>
              <input
                className="form-control"
                type="tel"
                placeholder="Phone number"
                ref={phoneRef}
                onChange={(e) => {
                  phoneOnChange(e); // оригинальный onChange от register
                  trigger("card_number"); // перевалидировать card_number
                }}
                {...phoneRest}
              />
            </InputGroup>
          </Col>
        </Row>

        <Row>
          {/* beneficiary_last_name */}
          <Col md="6 mb-3">
            <Label>Beneficiary Last Name</Label>
            <input
              className="form-control"
              name="beneficiary_last_name"
              type="text"
              placeholder="Beneficiary last name"
              {...register("beneficiary_last_name")}
            />
          </Col>

          {/* beneficiary_first_name */}
          <Col md="6 mb-3">
            <Label>Beneficiary First Name</Label>
            <input
              className="form-control"
              name="beneficiary_first_name"
              type="text"
              placeholder="Beneficiary first name"
              {...register("beneficiary_first_name")}
            />
          </Col>
        </Row>

        <Row>
          {/* amount — required */}
          <Col md="6 mb-3">
            <Label>
              Amount
              {/* <span className="text-danger">*</span> */}{" "}
              <span className="text-danger">
                {errors.amount && errors.amount.message}
              </span>
            </Label>
            <InputGroup>
              <InputGroupText>$</InputGroupText>
              <input
                className="form-control no-arrows"
                name="amount"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                {...register("amount", {
                  required: "Amount is required",
                  min: {
                    value: 0.01,
                    message: "Amount must be greater than 0",
                  },
                })}
              />
            </InputGroup>
          </Col>

          {/* internal_id */}
          <Col md="6 mb-3">
            <Label>Internal ID</Label>
            <input
              className="form-control"
              name="internal_id"
              type="text"
              placeholder="Internal ID"
              {...register("internal_id")}
            />
            <span className="d-block text-danger">
              {errors.internal_id && "Internal ID is required"}
            </span>
          </Col>
        </Row>

        <Btn
          attrBtn={{
            color: "primary",
            type: "submit",
            onClick: setClickFunc,
            disabled: loading,
          }}
        >
          Submit Form
        </Btn>
      </Form>
      {loading && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0,0,0,0.3)",
            zIndex: 2,
            borderRadius: "4px",
          }}
        >
          <div className="loader-box">
            <Spinner attrSpinner={{ className: "loader-30" }} />
          </div>
        </div>
      )}
    </Fragment>
  );
};

export default TransferForm;
