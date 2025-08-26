import React, { useState } from 'react';
import { useForm } from "react-hook-form";
import Contact from '../../public/contact.jpg';

function contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const onSubmit = async (data) => {
    setLoading(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      const response = await fetch('http://localhost:4001/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.Name,
          email: data.Email,
          message: data.message
        })
      });

      const result = await response.json();

      if (response.ok) {
        setSuccessMessage('Thank you! Your message has been sent successfully.');
        reset(); // Clear form
      } else {
        setErrorMessage(result.error || 'Failed to send message. Please try again.');
      }
    } catch (error) {
      setErrorMessage('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-screen-xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-center text-[#00C2A8] mb-12">
        Contact Us
      </h1>

      {successMessage && (
        <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-md">
          {successMessage}
        </div>
      )}
      
      {errorMessage && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-md">
          {errorMessage}
        </div>
      )}

      <div className="flex flex-col md:flex-row items-center md:items-start bg-white dark:bg-slate-900 rounded-lg shadow-md overflow-hidden">
        {/* Left Image */}
        <div className="w-full md:w-1/2 h-80 md:h-auto">
          <img
            src={Contact}
            alt="Contact Illustration"
            className="object-cover w-full h-full"
          />
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name Field */}
            <div>
              <label className="block mb-2 font-medium">Your Name</label>
              <input
                type="text"
                placeholder="Enter Your Full Name"
                className="w-full border rounded-md p-3 dark:bg-slate-900 dark:text-white dark:border-white"
                {...register("Name", { required: true })}
              />
              {errors.Name && (
                <p className="text-sm text-red-500 mt-1">This field is required</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label className="block mb-2 font-medium">Your Email</label>
              <input
                type="email"
                placeholder="Enter Your Email"
                className="w-full border rounded-md p-3 dark:bg-slate-900 dark:text-white dark:border-white"
                {...register("Email", { required: true })}
              />
              {errors.Email && (
                <p className="text-sm text-red-500 mt-1">This field is required</p>
              )}
            </div>

            {/* Message Field */}
            <div>
              <label className="block mb-2 font-medium">Your Message</label>
              <textarea
                placeholder="Enter Your Message"
                className="w-full border rounded-md p-3 h-32 resize-none dark:bg-slate-900 dark:text-white dark:border-white"
                {...register("message", { required: true })}
              ></textarea>
              {errors.message && (
                <p className="text-sm text-red-500 mt-1">This field is required</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={loading}
                className={`bg-[#00C2A8] hover:bg-[#009B85] text-white px-8 py-3 rounded-md transition-colors ${
                  loading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {loading ? 'Sending...' : 'Submit'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default contact;
