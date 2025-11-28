import useForm from "./useForm";
import "./Form.css";

function LoginForm() {
  const { values, handleChange, handleSubmit } = useForm({
    email: "",
    password: ""
  });

  return (
    <div className="card">
      <h2>Login</h2>

      <form onSubmit={handleSubmit(() => alert("Login Success"))}>
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={values.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={values.password}
          onChange={handleChange}
        />

        <button>Login</button>
      </form>
    </div>
  );
}

export default LoginForm;
