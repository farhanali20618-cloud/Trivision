import { Route, Routes } from "react-router-dom";
import Sign_in from "./components/sign/Sign_in";
import Sign_up from "./components/sign/sign_up";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Sign_in />} />
        <Route path="/Sign_up" element={<Sign_up />} />
        <Route path="/Sign_in" element={<Sign_in />} />
      </Routes>
    </>
  );
}

export default App;
