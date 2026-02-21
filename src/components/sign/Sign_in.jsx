import { useState } from "react";
import logo from "../../assets/images/logo.svg";
import "./Sign_in.css";
import { Link } from "react-router-dom";
import { percentage } from "../../utils/precentage";

function Sign_in() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handlesubmit = (e) => {
    e.preventDefault();
    console.log("email", email);
    console.log("password", password);
    setEmail("");
    setPassword("");
  };
  return (
    <>
      <div className="parent_sign_in">
        <div className="container">
          <div className="logo_sign_in">
            <img src={logo} className="logo" alt="hello " />
          </div>
          <div className="form_sign_in">
            <h2 className="form_title">Login</h2>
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
              <button type="submit" className="form_button">
                Sign in
              </button>
            </form>
            <p className="form_register">
              <Link to="/Sign_up">Register?</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sign_in;
