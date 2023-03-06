import React from "react";
import "./Overview.scss";
import IList from "../../DocProfile/IList/IList";
function Overview() {
  return (
    <div className="row">
      <div className="col-md-12 col-lg-9">
        <div className="about-doc">
          <h4>About Me</h4>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </div>
        <div className="edu-doc">
          <h4>Education</h4>
          <ul className="education-list">
            <IList
              info1={"American Dental Medical University"}
              info2={"BDS"}
              info3={"1998 - 2003"}
              t={true}
            />
            <IList
              info1={"American Dental Medical University"}
              info2={"BDS"}
              info3={"1998 - 2003"}
              t={true}
            />
          </ul>
        </div>
        <div className="edu-doc">
          <h4 style={{ paddingTop: "30px" }}>Work & Experience</h4>
          <ul className="education-list">
            <IList
              info1={"Glowing Smiles Family Dental Clinic"}
              info2={" 2010 - Present (5 years)"}
              t1={false}
            />
            <IList
              info1={"Glowing Smiles Family Dental Clinic"}
              info2={" 2010 - Present (5 years)"}
              t1={false}
            />
          </ul>
        </div>
        <div className="edu-doc">
          <h4 style={{ paddingTop: "30px" }}>Awards</h4>
          <ul className="education-list">
            <IList
              info1={`Humanitarian Award`}
              info2={
                " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin a ipsum tellus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
              }
              infohead={"July 2022"}
              t1={false}
              t2={true}
            />
            <IList
              info1={"Glowing Smiles Family Dental Clinic"}
              info2={
                " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin a ipsum tellus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
              }
              infohead={"July 2019"}
              t1={false}
              t2={true}
            />
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Overview;
