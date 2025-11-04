import { useState } from "react";
import Navbar from "../Components/Navbar/Navbar";
import { useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../Components/Firebase/Firebase";

const Login = () => {

  const navigate = useNavigate();
  const [signState, setSignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (signState === "Sign Up") {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        await updateProfile(userCredential.user, {
          displayName: name,
        });
        navigate("/");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        navigate("/");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <div className="relative flex justify-center items-center h-screen w-full bg-cover bg-center font-sans"
        style={{ backgroundImage: "url('/src/assets/background_banner.jpg')" }}>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>

        {/* Logo */}
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/1920px-Netflix_2015_logo.svg.png"
          alt="Netflix Logo"
          className="absolute top-5 left-8 w-40 sm:w-32 z-10"
        />

        {/* Login Box */}
        <form
          onSubmit={handleAuth}
          className="relative z-20 bg-black bg-opacity-75 p-10 sm:p-6 rounded-md w-full max-w-sm text-white"
        >
          <h1 className="text-3xl font-bold mb-6 text-center">{signState}</h1>
          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

          {signState === "Sign Up" && (
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-3 mb-4 bg-neutral-800 border border-neutral-700 rounded-md text-white focus:outline-none focus:ring-1 focus:ring-red-600"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <input
            type="email"
            placeholder="Email or mobile number"
            className="w-full p-3 mb-4 bg-neutral-800 border border-neutral-700 rounded-md text-white focus:outline-none focus:ring-1 focus:ring-red-600"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 mb-5 bg-neutral-800 border border-neutral-700 rounded-md text-white focus:outline-none focus:ring-1 focus:ring-red-600"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full p-3 bg-red-600 hover:bg-red-700 transition font-semibold text-white rounded-md mb-4">
            {signState}
          </button>

          <a href="#" className="text-sm text-gray-400 hover:underline block mb-4 text-center">
            Forgot password?
          </a>

          <div className="flex items-center justify-between text-gray-400 text-sm mb-6">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-red-600" /> Remember me
            </label>
          </div>

          <div className="text-gray-400 text-sm text-center mb-4">
            {signState === "Sign In" ? (
              <span>
                New to Netflix?{" "}
                <span
                  onClick={() => setSignState("Sign Up")}
                  className="text-white font-semibold cursor-pointer hover:underline"
                >
                  Sign Up Now.
                </span>
              </span>
            ) : (
              <span>
                Already have an account?{" "}
                <span
                  onClick={() => setSignState("Sign In")}
                  className="text-white font-semibold cursor-pointer hover:underline"
                >
                  Sign In Now.
                </span>
              </span>
            )}
          </div>

          <p className="text-xs text-gray-500 leading-relaxed text-center">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
            <a href="#" className="text-blue-500 hover:underline">
              Learn more.
            </a>
          </p>
        </form>
      </div>
    </>

  );
};

export default Login;

