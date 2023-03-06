import React from "react";

function IList({ infohead, info1, info2, info3, t1, t2 }) {
  return (
    <>
      <li>
        <div style={{ disply: "flex", flexDirection: "column" }}>
          <div className="edu-li">
            <div className="circle"></div>
          </div>
          <div className="line" />
        </div>

        <div style={{ marginLeft: "35px", marginBottom: "18px" }}>
          {t2 && <span style={{ color: "#20c0f3" }}>{infohead}</span>}
          <h6>{info1}</h6>
          <p style={{ marginBottom: "0.5rem", fontSize: "14px" }}>{info2}</p>
          {t1 && (
            <p
              style={{
                color: "#757575",
                fontSize: "14px",
                marginBottom: 0,
              }}
            >
              {info3}
            </p>
          )}
        </div>
      </li>
    </>
  );
}

export default IList;
