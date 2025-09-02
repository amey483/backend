import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span>&copy; {new Date().getFullYear()} StayEase. All rights reserved.</span>
      </div>
    </footer>
  );
}
