import { faHome } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

function BreadCrumb({title}) {
  return (
    <nav
      className="pt-3 pe-4 fw-light"
    >
      <ol  className="d-flex breadcrumb gap-1">
        <li className="breadcrumb-item ps-2">
          <a href="#" className="gap-1 d-flex align-items-center">
            خانه
            <FontAwesomeIcon icon={faHome} />
          </a>
        </li>
        <li>/</li>
        <li className="breadcrumb-item">
            {title}
        </li>
      </ol>
    </nav>
  );
}

export default BreadCrumb;
