import { Route, Routes } from "react-router-dom";
import { ROUTES } from "./constant/routes";

function App() {
  return (
    <>
      <Routes>
        {ROUTES.map((route, idx) => (
          <Route key={idx} path={route.path} element={route.element} />
        ))}
      </Routes>
    </>
  );
}

export default App;
