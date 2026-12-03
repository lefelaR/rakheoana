import React from "react";
import { LuMail, LuMap, LuPhone } from "react-icons/lu";
import Icon from "./Icon";

const contactInformation = () => {
  return (
    <div className="row justify-content-center">
      <div className="col-lg-4 col-md-6 col-sm-7">
        <div className="contact-box text-center mt-30">
          <div className="contact-icon">
            <Icon icon={LuMap} aria-hidden="true" />
          </div>
          <div className="contact-content">
            <h6 className="contact-title">Address</h6>
            <p>Claremont, Western Cape 7708</p>
          </div>
        </div>
      </div>
      <div className="col-lg-4 col-md-6 col-sm-7">
        <div className="contact-box text-center mt-30">
          <div className="contact-icon">
            <Icon icon={LuPhone} aria-hidden="true" />
          </div>
          <div className="contact-content">
            <h6 className="contact-title">Phone</h6>
            <p>+277 (0) 8 375 4146</p>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-md-6 col-sm-7">
        <div className="contact-box text-center mt-30">
          <div className="contact-icon">
            <Icon icon={LuMail} aria-hidden="true" />
          </div>
          <div className="contact-content">
            <h6 className="contact-title">Email</h6>
            <p>rakgew@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default contactInformation;
