import { useState } from "react";
import logo from "../../assets/images/logo.svg";
import "./Sign_in.css";
import { Link } from "react-router-dom";

function Sign_up() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [conformPassword, setconformPassword] = useState("");
  const handlesubmit = (e) => {
    e.preventDefault();
    if (password !== conformPassword) {
      alert("Password doesn't same ");
    }
    if (password === conformPassword && password.length < 5) {
      alert("make password strong ");
    } else {
      console.log("email", email);
      console.log("password", password);
      setEmail("");
      setPassword("");
      setconformPassword("");
    }
  };
  return (
    <>
      <div className="parent_sign_in">
        <div className="container">
          <div className="logo_sign_in">
            <img src={logo} className="logo" alt="hello " />
          </div>
          <div className="form_sign_in">
            <h2 className="form_title">Sign Up</h2>
            <form className="form_inputs" onSubmit={handlesubmit}>
              <input
                type="email"
                placeholder="Email"
                className="form_input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                className="form_input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Re Write-Password"
                className="form_input"
                value={conformPassword}
                onChange={(e) => setconformPassword(e.target.value)}
                required
              />
              <button type="submit" className="form_button">
                Sign up
              </button>
            </form>
            <p className="form_register">
              <Link to="/Sign_in">Already have account</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sign_up;
