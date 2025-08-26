import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Login from "./login";
import { useForm } from "react-hook-form";
import toast, { Toaster } from 'react-hot-toast';

function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const response = await fetch('http://localhost:4001/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: data.username,
          email: data.email,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || 'Registration failed');
        return;
      }
      
      toast.success(result.message || 'User is created successfully!');
      navigate('/');

    } catch (error) {
      toast.error('Network error: ' + error.message);
    }
  };

  return (
    <>
      <Toaster />
      <div className="flex h-screen items-center justify-center">
        <dialog id="my_modal_3" className="border-[2px] shadow-md p-5 rounded-md" open>
          <div className="">
            <form onSubmit={handleSubmit(onSubmit)}>
              <Link to="/" className="btn btn-sm btn-circle absolute right-2 top-2">✕</Link>

              <h3 className="text-2xl font-bold relative inline-block pb-2 text-[#00C2A8]">
                SignUp
                <span className="absolute left-0 -bottom-1 h-1 w-full bg-[#00C2A8] rounded"></span>
              </h3>

              <div className="mt-4 space-y-2">
                <span>Name</span>
                <br />
                <input
                  type="text"
                  placeholder="Enter Your Full Name"
                  className="input input-bordered w-full max-w-xs border-none rounded-md"
                  {...register("username", { required: true })}
                />
                <br />
                {errors.username && (
                  <span className="text-sm text-red-500">This field is required</span>
                )}
              </div>
              <div className="mt-4 space-y-2">
                <span>Email</span>
                <br />
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="input input-bordered w-full max-w-xs border-none rounded-md"
                  {...register("email", { required: true })}
                />
                <br />
                {errors.email && (
                  <span className="text-sm text-red-500">This field is required</span>
                )}
              </div>
              <div className="mt-4 space-y-2">
                <span>Password</span>
                <br />
                <input
                  type="password"
                  placeholder="Enter Your Password"
                  className="input input-bordered w-full max-w-xs border-none rounded-md"
                  {...register("password", { required: true })}
                />
                <br />
                {errors.password && (
                  <span className="text-sm text-red-500">This field is required</span>
                )}
              </div>
              <div className="flex justify-around mt-4">
                <button className="btn bg-[#FB7185] hover:bg-[#F43F5E] text-white mr-40 w-30 rounded-xl px-3 py-1">SignUp</button>
                <p>
                  Have Account?{" "}
                  <button
                    type="button"
                    className="underline text-blue-500 cursor-pointer"
                    onClick={() => document.getElementById("my_modal_2").showModal()}
                  >
                    Login
                  </button>{" "}
                  <Login />
                </p>
              </div>
            </form>
          </div>
        </dialog>
      </div>
    </>
  );
}

export default Signup;
