import { faEnvelope, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import styles from "./send.module.css";
function SendComment() {
  return (
    <div className="pe-2">
      <h5>ارسال نظر</h5>
      <div className={styles.bb2}>
        <form className="w-100">
          <div
            className={`${styles.bb} d-flex align-items-center pt-4`}
            style={{ gap: "190px" }}
          >
            <label className={styles.bb5}>نام</label>
            <div className={`${styles.bb3} input-group   flex-row-reverse`}>
              <input
                type="text"
                className="form-control w-75"
                placeholder="نام"
              />
              <span class="input-group-text" id="basic-addon1">
                <FontAwesomeIcon icon={faUser} />
              </span>
            </div>
          </div>
          <div
            className={`${styles.bb} d-flex align-items-center pt-4`}
            style={{ gap: "168px" }}
          >
            <label className={styles.bb5}>ایمیل</label>
            <div className={`${styles.bb3} input-group   flex-row-reverse`}>
              <input
                type="text"
                className="form-control w-75"
                placeholder="ایمیل"
              />
              <span class="input-group-text" id="basic-addon1">
                <FontAwesomeIcon icon={faEnvelope} />
              </span>
            </div>
          </div>
          <div
            className={`${styles.bb} d-flex align-items-center pt-4`}
            style={{ gap: "168px" }}
          >
            <label className={styles.bb5}>پیغام</label>
            <textarea
              type="text"
              className={`${styles.bb3} form-control`}
              placeholder="پیغام شما..."
            />
          </div>
          <div className="text-center pt-2">
            <button
              className="btn btn-danger text-light"
              style={{ width: "100px" }}
            >
              ارسال
            </button>
          </div>
        </form>
        <div className={styles.dd1}>
          <ul className="p-0" style={{listStyle : "initial"}}>
            <li>
              <p>نشانی ایمیل شما منتشر نخواهد شد</p>
            </li>
            <li>
              <p>تا حد امکان نظرات در مورد کیفیت و تجربه شما از مصرف این محصول باشد.</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default SendComment;
