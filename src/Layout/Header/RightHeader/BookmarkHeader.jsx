import React, { Fragment, useState, useEffect, useCallback } from "react";

import { MENUITEMS } from "../../Sidebar/Menu";
import SvgIcon from "../../../Components/Common/Component/SvgIcon";
import { useNavigate } from "react-router";

const BookmarkHeader = (props) => {
  // eslint-disable-next-line
  const [mainmenu, setMainMenu] = useState(MENUITEMS);
  const history = useNavigate();

  return (
    <Fragment>
      <li className="onhover-dropdown">
        <div
          className="notification-box"
          onClick={() =>
            history(`${process.env.PUBLIC_URL}/service/create-qr-form`)
          }
        >
          <SvgIcon iconId="star" />
        </div>
      </li>
    </Fragment>
  );
};

export default BookmarkHeader;
