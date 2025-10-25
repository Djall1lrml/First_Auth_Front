import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";
import "../styles/form.css";
import LoadingIndicator from "./Loadingindicator";
function Form({ route, method }) {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [loading, setloading] = useState(false);
  const navigate = useNavigate();
  const handlesubmit = async (e) => {
    setloading(true);
    e.preventDefault();
    try {
      const res = await api.post(route, { username, password });
      if (method === "login") {
        localStorage.setItem(ACCESS_TOKEN, res.data.access);
        localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
        navigate("/");
      } else {
        navigate("/login");
      }
    } catch (error) {
      alert(error);
    } finally {
      setloading(false);
    }
  };
  const name = method === "login" ? "Login" : "Register";
  return (
    <div>
      <form onSubmit={handlesubmit} className="form-container">
        <h1>{name}</h1>
        <input
          className="form-input"
          type="text"
          value={username}
          onChange={(e) => {
            setusername(e.currentTarget.value);
          }}
          placeholder="UserName"
        />
        <input
          className="form-input"
          type="password"
          value={password}
          onChange={(e) => {
            setpassword(e.currentTarget.value);
          }}
          placeholder="Password"
        />
        {loading && <LoadingIndicator />}
        <button className="form-button" type="submit">
          {name}
        </button>
      </form>
    </div>
  );
}
export default Form;
