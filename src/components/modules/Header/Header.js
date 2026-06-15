import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import React from "react";
import styles from './headers.module.css'
function Header({ title ,href}) {
  return (
    <div className="d-flex justify-content-between p-4">
      <strong className="fs-4">{title}</strong>
      <Link href={href} className={styles.ShowAll}>
        <p className="fs-3">نمایش همه</p>
        <FontAwesomeIcon icon={faArrowLeft} className="pb-3" />
      </Link>
    </div>
  );
}

export default Header;
