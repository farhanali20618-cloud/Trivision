import Sign_in from "../components/sign/Sign_in";
import Sign_up from "../components/sign/sign_up";

export const NAVIGATION = {
  HOME: "/",
  SIGNUP: "sign-up",
  SIGNIN: "sign-in",
};

export const ROUTES = [
  {
    name: "Home",
    path: "/",
    element: <Sign_in />,
  },
  {
    name: "SignIn",
    path: "/sign-in",
    element: <Sign_in />,
  },
  {
    name: "SignIn",
    path: "/sign-up",
    element: <Sign_up />,
  },
];
