import React from "react";
import "../styles/Laptop.css";

function Laptop() {
  return (
    <>
      <div className="Laptop">
        <div className="Laptop-cont">
          <h2 className="word">
            Get our software
          </h2>
          <p className="text">
            The source of powerful qorld and making your future sure. It’s a straight forward software for you.
            <br />
            The source of powerful qorld and making future sure. Its a straight forward software. Paired with dynamic image of the actual tool and the performance.
          </p>
          <button className="dowland-btn">
              Download now
          </button>
        </div>
        <div className="lap">
          <img src="../public/images/Laptop.png" alt="" />
        </div>
      </div>
    </>
  );
}

export default Laptop;