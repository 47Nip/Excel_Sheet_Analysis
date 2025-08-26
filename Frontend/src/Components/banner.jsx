import React, { useEffect } from "react";
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import BannerImage from '../../public/7559348.jpg';
import Upload from '../../public/upload.jpg';
import Result from '../../public/result.jpg';
import toast from "react-hot-toast";
import History from '../../public/49802.jpg';

function Banner() {
  useEffect(() => {
    const message = localStorage.getItem("logoutMessage");
    if (message) {
      toast.success(message);
      localStorage.removeItem("logoutMessage");
    }
  }, []);

  return (
   <>
   <div className="max-w-screen-2xl  container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
    <div className="w-full order-2 md:order-1 md:w-1/2 mt-12 md:mt-32">
        <div className="space-y-16">
            <h1 className="text-4xl font-bold">Hello, welcome here to master something <span className="text-[#00C2A8]">new always!!!</span></h1>
        <p className=" text-l md:text-xl">
            Data doesn’t have to be confusing. With Excel Analytic, you can easily organize, analyze, and visualize your data to uncover powerful stories and drive real result
        </p>
        <label className=" px-3 py-2 border rounded-md flex items-center gap-2">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="h-4 w-4 opacity-70">
    <path
      d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
    <path
      d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
  </svg>
  <input type="text" className="grow outline-none dark:bg-slate-900 dark:text-white" placeholder="Email" />
</label>

        </div>
        <button className="btn  bg-[#00C2A8] hover:bg-[#009B85] mt-6 btn-active  mb-28">Request For Help</button>

    </div>
    <div className="order-1 w-full md:w-1/2">
        <img src ={BannerImage} alt="banner" className="w-md h-md mt-20 px-10 md:ml-16 object-cover rounded-lg " />
    </div>
   </div>
   {/* Features start */}
    <section className="bg-white dark:bg-slate-900 py-12 px-4">
      <div className="max-w-screen-xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-[#00C2A8] mb-8">Our Features</h2>
        <div className="grid gap-8 md:grid-cols-3">
          
          {/* Feature 1 */}
          <div className="bg-[#F9FAFB] dark:bg-slate-800 p-6 rounded-lg shadow hover:shadow-lg transition">
            <img src={Upload} alt="Upload Excel" className="mx-auto mb-4 w-md h-md object-contain" />
            <h3 className="text-xl font-semibold mb-2 text-[#00C2A8]">Upload Excel</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Easily upload your Excel sheets and start analyzing instantly.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-[#F9FAFB] dark:bg-slate-800 p-6 rounded-lg shadow hover:shadow-lg transition">
            <img src={Result} alt="View Results" className="mx-auto mb-4 w-md h-md object-contain" />
            <h3 className="text-xl font-semibold mb-2 text-[#FB7185]">View Results</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Get clear, smart insights from your data with just a click.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-[#F9FAFB] dark:bg-slate-800 p-6 rounded-lg shadow hover:shadow-lg transition">
            <img src={History} alt="History" className="mx-auto mb-4 w-md h-md object-contain" />
            <h3 className="text-xl font-semibold mb-2 text-[#00C2A8]">Past History</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Check your past uploads and results anytime you need.
            </p>
          </div>

        </div>
      </div>
    </section>

    {/* our member */}
    <section className="bg-white dark:bg-slate-900 py-12 px-4">
      <div className="max-w-screen-xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8 text-[#00C2A8]">Our Impact in Numbers</h2>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Stat 1 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="p-6 rounded-lg shadow bg-[#F9FAFB] dark:bg-slate-800 hover:scale-105 transition"
          >
            <h3 className="text-4xl font-bold text-[#00C2A8]">
              <CountUp end={500} duration={2} />+
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mt-2">Active Users</p>
          </motion.div>

          {/* Stat 2 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-6 rounded-lg shadow bg-[#F9FAFB] dark:bg-slate-800 hover:scale-105 transition"
          >
            <h3 className="text-4xl font-bold text-[#FB7185]">
              <CountUp end={10000} duration={2.5} />+
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mt-2">Reports Created</p>
          </motion.div>

          {/* Stat 3 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="p-6 rounded-lg shadow bg-[#F9FAFB] dark:bg-slate-800 hover:scale-105 transition"
          >
            <h3 className="text-4xl font-bold text-[#00C2A8]">
              <CountUp end={99.9} decimals={1} duration={2} />%
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mt-2">Data Accuracy</p>
          </motion.div>
        </div>
      </div>
    </section>
   </>
  )
}

export default Banner;
