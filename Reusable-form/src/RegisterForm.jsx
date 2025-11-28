import useForm from "./useForm";
import "./Form.css";

function RegisterForm() {
  const { values, handleChange, handleSubmit } = useForm({
    username: "",
    email: "",
    password: ""
  });

  return (
    <div className="card">
      <h2>Registration</h2>

      <form onSubmit={handleSubmit(() => alert("Registered Successfully"))}>
        <input
          type="text"
          name="username"
          placeholder="Enter Username"
          value={values.username}
          onChange={handleChange}
        />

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

        <button>Register</button>
      </form>
    </div>
  );
}

export default RegisterForm;
