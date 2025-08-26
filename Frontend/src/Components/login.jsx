import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from "react-hook-form";
import toast, { Toaster } from 'react-hot-toast';

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const response = await fetch('http://localhost:4001/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });
      if (!response.ok) {
        const errorResult = await response.json();
        toast.error(errorResult.message || 'Login failed');
        return;
      }
    const result = await response.json();
    localStorage.setItem('token', result.token);
    toast.success(result.message || 'Login successful');
    window.dispatchEvent(new Event('login'));
    document.getElementById("my_modal_2").close();
    
    // Role-based redirection
    setTimeout(() => {
      if (result.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    }, 500);
    } catch (error) {
      toast.error('Network error: ' + error.message);
    }
  };

 const logout = () => {
  localStorage.removeItem('token');
  window.dispatchEvent(new Event('logout'));
  toast.success('Logout successful');
  setTimeout(() => {
    navigate('/');
  }, 100);
};


  return (
    <>
      <Toaster />
      <div>
        <dialog id="my_modal_2" className="modal">
          <div className="modal-box">
            <form onSubmit={handleSubmit(onSubmit)} method="dialog">
              {/* Close button */}
              <Link
                to="/"
                className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                onClick={() => document.getElementById("my_modal_2").close()}
              >
                ✕
              </Link>

              <h3 className="text-2xl font-bold relative inline-block pb-2 text-[#00C2A8]">
  Login
  <span className="absolute left-0 -bottom-1 h-1 w-full bg-[#00C2A8] rounded"></span>
</h3>

              {/* Email */}
              <div className="mt-4 space-y-2">
                <span>Email</span>
                <br />
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="input input-bordered w-full max-w-xs border-none rounded-md"
                  {...register("email", { required: true })}
                />
                <br/>
                {errors.email && (
                  <span className="text-sm text-red-500">This field is required</span>
                )}
              </div>

              {/* Password */}
              <div className="mt-4 space-y-2">
                <span>Password</span>
                <br />
                <input
                  type="password"
                  placeholder="Enter Your Password"
                  className="input input-bordered w-full max-w-xs border-none rounded-md"
                  {...register("password", { required: true })}
                />
                <br/>
                {errors.password && (
                  <span className="text-sm text-red-500">This field is required</span>
                )}
              </div>

              {/* Buttons */}
              <div className="flex justify-around mt-4">
                <button
                  type="submit"
                  className="btn bg-[#FB7185] hover:bg-[#F43F5E] text-white mr-40 w-30 rounded-xl px-3 py-1"
                >
                  Login
                </button>
                <p>
                  Not Registered?{' '}
                  <Link
                    to="/signup"
                    className="underline text-blue-500 cursor-pointer"
                  >
                    Signup
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </dialog>
      </div>
    </>
  );
}

export default Login;
