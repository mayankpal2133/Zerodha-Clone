import React from "react";

function Pricing() {
  return (
    <div className="container" style={{ marginTop: "100px" }}>
      <div className="row">
        {/* Left Content */}
        <div className="col-6">
          <h3>Unbeatable pricing</h3>
          <p className="text-muted">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="#">
            See pricing <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>

        {/* Right Content with side-by-side boxes */}
        <div className="col-6">
          <div className="d-flex">
            {/* Box 1 */}
            <div
                
              style={{
                width: "300px",
                height: "140px",
                border: "2px solid black",
              }}
            >
              <h2 className="text-center">
                <i className="fa fa-inr" aria-hidden="true"></i>0
              </h2>
              <p className="text-center">
                Free equity delivery and direct mutual funds
              </p>
            </div>

            {/* Box 2 */}
            <div
              style={{
                width: "300px",
                height: "140px",
                border: "2px solid black",
              }}
            >
              <h2 className="text-center">
                <i className="fa fa-inr" aria-hidden="true"></i>20
              </h2>
              <p className="text-center">
                Intraday and F&O trades at ₹20 flat per order
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Pricing };
