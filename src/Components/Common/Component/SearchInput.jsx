import React from "react";
import { Input } from "reactstrap";
import { Search } from "react-feather";

const SearchInput = ({
  value,
  onChange,
  placeholder = "Search",
  className = "",
  style,
  wrapperStyle,
}) => {
  return (
    <>
      <style>
        {`
          .common-search-input-wrap {
            position: relative;
            display: inline-flex;
            align-items: center;
          }

          .common-search-input-icon {
            position: absolute;
            left: 12px;
            color: #94a3b8;
            pointer-events: none;
            z-index: 1;
          }

          .common-search-input-field {
            padding-left: 38px;
          }

          .common-search-input-field::placeholder {
            color: #94a3b8;
            opacity: 1;
          }
        `}
      </style>
      <div
        className={`common-search-input-wrap ${className}`.trim()}
        style={wrapperStyle}
      >
        <Search size={16} className="common-search-input-icon" />
        <Input
          className="common-search-input-field"
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          style={style}
        />
      </div>
    </>
  );
};

export default SearchInput;
