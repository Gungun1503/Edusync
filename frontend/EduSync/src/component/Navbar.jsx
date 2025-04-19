import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
    <Link className="navbar-brand" to="/">EduSync</Link>
    <div className="navbar-nav">
      <Link className="nav-link" to="/users">Users</Link>
      <Link className="nav-link" to="/qr">Generate QR</Link>
      <Link className="nav-link" to="/mark">Mark Attendance</Link>
    </div>
  </nav>
);

export default Navbar;
