import { useState } from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword,setShowPassword]=useState(false);
  const { name, email, password}=formData;

  const handleChange=(e)=> {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit=(e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("All fields are required");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters long");
      return;
    }

    alert("Signup Successful!");
    setFormData({ name: "", email: "", password: "" });
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen w-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-vector/abstract-watercolor-background_23-2149038179.jpg')",
      }}
    >
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-lg bg-opacity-90">
        <h2 className="mb-3 text-center text-2xl font-bold text-gray-800">
          Create Account
        </h2>
        <div className="flex justify-center space-x-6 mb-6">
          <img
            src="https://static.vecteezy.com/system/resources/previews/046/861/647/non_2x/google-logo-transparent-background-free-png.png"
            className="w-5 h-5 hover:scale-110 transition-transform"
            alt="google"
          />
          <img
            src="https://img.freepik.com/premium-psd/facebook-logo-blue-circle_705838-12823.jpg?semt=ais_hybrid&w=740&q=80"
            alt="facebook"
            className="w-5 h-5 hover:scale-110 transition-transform"
          />
          <img
            src="https://static.vecteezy.com/system/resources/previews/018/930/415/non_2x/instagram-logo-instagram-icon-transparent-free-png.png"
            alt="Instagram"
            className="w-5 h-5 hover:scale-110 transition-transform"
          />
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              name="name"
              value={name}
              placeholder="Enter Your Name"
              className="w-full rounded-lg border p-2 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/1077/1077114.png"
              alt="Name Icon"
              className="absolute left-3 top-2 w-4 h-5 opacity-60"
            />
          </div>

          <div className="relative">
            <input
              type="email"
              name="email"
              value={email}
              placeholder="Enter Your Email"
              className="w-full rounded-lg border p-2 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/732/732200.png"
              alt="Email Icon"
              className="absolute left-3 top-2 w-4 h-4 opacity-60"
            />
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={password}
              placeholder="Enter Password"
              maxLength={12}
              className="w-full rounded-lg border p-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/3064/3064155.png"
              alt="Password Icon"
              className="absolute left-3 top-2 w-4 h-5 opacity-60"
            />
            <img
              src={showPassword
                  ? "https://cdn-icons-png.flaticon.com/512/709/709612.png"
                  : "https://cdn-icons-png.flaticon.com/512/709/709612.png"
              }
              alt="Toggle Password"
              className="absolute right-3 top-2 w-4 h-6 cursor-pointer opacity-70"
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              backgroundColor: "#007BFF",
              color: "white",
              padding: "10px",
              borderRadius: "8px",
              fontWeight: "600",
              border: "none",
              cursor: "pointer",
            }}
          >
            Register
          </button>

          <div className="text-right">
            <Link to="/" className="font-medium text-blue-500 hover:underline">
              Forgot Password?
            </Link>
          </div>
        </form>

        <div className="mt-4 flex justify-center text-sm text-gray-700">
          <p>
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-blue-500 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;