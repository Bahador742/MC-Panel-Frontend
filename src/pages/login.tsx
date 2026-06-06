import { FaChevronRight, FaLock, FaUser } from "react-icons/fa";
import { useForm } from "react-hook-form";
// @ts-ignore
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type loginDTO } from "../types & schemas/schemas/login";
import { ScaleLoader } from "react-spinners";
import axios from "axios";
import useNotif from "../store/notif";

function Login() {
  const { openNotif } = useNotif();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<loginDTO>({
    resolver: zodResolver(loginSchema),
  });
  const onSubmit = async (data: loginDTO) => {
    try {
      openNotif("hello", "suc");
      // await axios.post("http://localhost:5834", data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="px-4 py-6 mx-auto my-auto bg-gray-950/75 shadow-xl rounded-xl border border-gray-900 text-gray-300 flex flex-col items-center"
    >
      <h1 className="text-2xl text-blue-400/80">Login</h1>
      <div className="flex flex-col p-4">
        <label
          className={`w-full p-2 ${
            errors.username && "text-red-400"
          } `}
          htmlFor="username"
        >
          {errors.username ? errors.username.message : "Username"}
        </label>

        <div className="relative group">
          <FaUser className="formInpIcon" />
          <input
            autoComplete="off"
            type="text"
            {...register("username")}
            className="formInputs rounded"
            placeholder="username"
          />
        </div>
        <label
          className={`w-full mt-3 p-2 ${
            errors.password && "text-red-400"
          } `}
          htmlFor="password"
        >
          {errors.password ? errors.password.message : "Username"}
        </label>
        <div className="relative group">
          <FaLock className="formInpIcon" />

          <input
            autoComplete="off"
            type="text"
            {...register("password")}
            className="formInputs rounded"
            placeholder="password"
          />
        </div>
      </div>
      <p className="mt-2 text-sm text-gray-400 mb-7">
        Forgot your password?{" "}
        <button className="text-gray-500 underline cursor-pointer hover:text-blue-400">
          reset
        </button>
      </p>

      <button
        type="submit"
        className="bg-blue-500/30 w-[80%] p-2 relative rounded  flex items-center justify-center gap-2"
      >
        {isSubmitting ? <ScaleLoader height={20} /> : <span>Login</span>}

        <FaChevronRight className="absolute right-3" />
      </button>
    </form>
  );
}

export default Login;
