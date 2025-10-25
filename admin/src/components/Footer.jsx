import React from "react";
import "../styles/footer.css"; // import CSS

export default function Footer() {
  return (
    <footer className="admin-footer">
      <p>© {new Date().getFullYear()} Real Estate Admin Panel. All rights reserved.</p>
    </footer>
  );
}
