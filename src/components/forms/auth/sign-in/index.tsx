import { Formik } from "formik";
import { FaEnvelope, FaUser } from "react-icons/fa6";
import { Link } from "react-router";

const FormSignIn: React.FC = () => {
  return (
    <Formik
      initialValues={{
        login: "",
        password: "",
        isLongSession: false,
      }}
      onSubmit={async (values) => {}}
    >
      {({ values, errors, handleChange }) => {
        return (
          <form className="flex flex-col gap-2.5">
            <h2 className="text-2xl font-bold text-center mb-4">Sign In</h2>
            <fieldset className="fieldset">
              <label className="fieldset-legend" htmlFor="id-input-login">
                Login
              </label>
              <label className="input">
                {values.login.includes("@") ? <FaEnvelope /> : <FaUser />}
                <input
                  name="login"
                  type={values.login.includes("@") ? "email" : "text"}
                  required
                  onChange={handleChange}
                  placeholder="Login"
                  minLength={8}
                  pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                  title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
                />
              </label>
              <p className={errors.login ? "text-error" : "hidden"}>
                {errors.login}
              </p>
            </fieldset>
            <fieldset className="fieldset">
              <label className="fieldset-legend" htmlFor="id-input-password">
                Password
              </label>
              <label className="input validator">
                <svg
                  className="h-[1em] opacity-50"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                    <circle
                      cx="16.5"
                      cy="7.5"
                      r=".5"
                      fill="currentColor"
                    ></circle>
                  </g>
                </svg>
                <input
                  type="password"
                  required
                  placeholder="Password"
                  minLength={8}
                  pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                  title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
                />
              </label>
              <p className={errors.password ? "text-error" : "hidden"}>
                {errors.password}
              </p>
              
            </fieldset>
            <fieldset className="fieldset flex flex-row items-center gap-10">
              <label className="label">
                <input
                  name="isLongSession"
                  type="checkbox"
                  onChange={handleChange}
                  defaultChecked={values.isLongSession ? true : undefined}
                  className="checkbox"
                />
                Lembre-se de mim
              </label>
              <Link to="/auth/forgot-password" className="link link-hover label">
                Recuperar minha senha
              </Link>
            </fieldset>
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
            >
              Sign In
            </button>
          </form>
        );
      }}
    </Formik>
  );
};

export default FormSignIn;
