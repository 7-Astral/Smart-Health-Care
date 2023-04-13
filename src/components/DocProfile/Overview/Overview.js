import React from "react";
import "./Overview.scss";
import IList from "../../DocProfile/IList/IList";
function Overview({overview}) {
  return (
    <div className="row">
      <div className="col-md-12 col-lg-9">
        <div className="about-doc">
          <h4>About Me</h4>
          <p>
            {overview.biography}
          </p>
        </div>
        <div className="edu-doc">
          <h4>Education</h4>
          <ul className="education-list">
            {overview.education.map((e)=> <IList
              key={e._id}
              info1={e.institute}
              info2={e.degree}
              info3={e.year}
              t={true}
            />)}
          </ul>
        </div>
        <div className="edu-doc">
          <h4 style={{ paddingTop: "30px" }}>Work & Experience</h4>
          <ul className="education-list">
            {
              overview.experience.map(e=><IList
                info1={e.hospital}
                info2={e.from+"-"+e.to}
                t1={false}
              />)
            }
            
          </ul>
        </div>
        <div className="edu-doc">
          <h4 style={{ paddingTop: "30px" }}>Awards</h4>
          <ul className="education-list">
            {
              overview.awards.map(e=> <IList
                info1={e.awardname}
                info2={e.awarddesc}
                infohead={e.awardyear}
                t1={false}
                t2={true}
              />)
            }
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Overview;
