import {
  faArrowLeft,
  faArrowRotateLeft,
  faCircle,
  faCircleDot,
  faDotCircle,
  faEllipsis,
  faEllipsisVertical,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import styles from "./comment.module.css";
import Link from "next/link";
import SendComment from "../SendComment/SendComment";
function Comment() {
  return (
    <>
      <div className={styles.all}>
        <div className={styles.top}>
          <img src="/comment/head.png" className="rounded-3 mb-3" alt="" />
          <div
            className={`${styles.title} d-flex  align-items-center pe-4 gap-4 w-100`}
          >
            <p className={styles.name}>شنبه 2 تیر 1403 - 21:34</p>
            <FontAwesomeIcon
              icon={faCircleDot}
              className={styles.dot}
              style={{ fontSize: "8px" }}
            />
            <p className={styles.name}>علیرضا قناعت جو</p>
          </div >
          <div className="d-flex justify-content-end w-100">
            <FontAwesomeIcon
              icon={faEllipsisVertical}
              className="fs-4"
              style={{ cursor: "pointer" }}
            />
          </div>
        </div>
        <div className={` pe-5 pt-4`}>
          <p className={styles.body}>
            {" "}
            واقعا از شما تشکر می کنم محصولات خیلی خوب شرایط اقساط عالی بی نظیر
            هستید ????????????????
          </p>
        </div>
        <div className="pt-2 pe-5">
          <Link href={""} className="d-flex align-items-center text-info gap-1">
            پاسخ
            <FontAwesomeIcon icon={faArrowLeft} />
          </Link>
        </div>
      </div>
    </>
  );
}

export default Comment;
