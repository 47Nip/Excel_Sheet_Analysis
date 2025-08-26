import React from "react";

export default function AboutPage() {
  return (
    <section className="max-w-screen-xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-[#00C2A8] mb-4">
          About Us
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Empowering businesses with data-driven insights to make smarter decisions
        </p>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#00C2A8]/10 to-cyan-500/10 dark:from-[#00C2A8]/20 dark:to-cyan-500/20 rounded-2xl p-8 md:p-12 mb-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-6">
            Transform Your Data Into Actionable Insights
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Founded in 2020, we specialize in creating analytical dashboards and reports 
            for organizations worldwide. Our mission is to simplify complex data into 
            actionable insights that drive business growth.
          </p>
          <button className="bg-[#00C2A8] hover:bg-[#009B85] text-white font-medium px-8 py-3 rounded-lg transition-colors duration-300">
            Get Started Today
          </button>
        </div>
      </div>

      {/* About Content */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Image Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"
            alt="Analytics Dashboard"
            className="w-full h-64 object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              Modern Analytics Platform
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Our intuitive dashboard provides real-time insights at your fingertips
            </p>
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
              Who We Are
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              We are a team of data enthusiasts dedicated to making analytics accessible 
              to everyone. Our platform combines cutting-edge technology with user-friendly 
              design to deliver insights that matter.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              From small businesses to large enterprises, we help organizations unlock 
              the full potential of their data through intuitive visualizations and 
              comprehensive reporting.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              To democratize data analytics by providing powerful, yet simple tools 
              that enable informed decision-making for businesses of all sizes.
            </p>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-8">
          Our Core Values
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Accuracy",
              description: "We ensure your data is reliable and trustworthy",
              icon: "📊"
            },
            {
              title: "Clarity",
              description: "Insights that are easy to understand and act upon",
              icon: "💡"
            },
            {
              title: "Innovation",
              description: "Using the latest tools and methods for better results",
              icon: "🚀"
            }
          ].map((value, index) => (
            <div key={index} className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-4">{value.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                {value.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { number: "500+", label: "Happy Clients" },
          { number: "50+", label: "Countries Served" },
          { number: "1000+", label: "Projects Completed" },
          { number: "99.9%", label: "Uptime Guaranteed" }
        ].map((stat, index) => (
          <div key={index} className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-[#00C2A8] mb-2">{stat.number}</div>
            <div className="text-gray-600 dark:text-gray-300">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Team Section */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-8">
          Meet Our Team
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Sarah Johnson",
              role: "CEO & Founder",
              image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
              bio: "10+ years in data analytics and business intelligence"
            },
            {
              name: "Michael Chen",
              role: "CTO",
              image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
              bio: "Expert in cloud computing and scalable architectures"
            },
            {
              name: "Emily Rodriguez",
              role: "Head of Design",
              image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
              bio: "Specializes in user experience and data visualization"
            }
          ].map((member, index) => (
            <div key={index} className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 text-center">
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-1">{member.name}</h3>
              <p className="text-[#00C2A8] font-medium mb-2">{member.role}</p>
              <p className="text-gray-600 dark:text-gray-300 text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-[#00C2A8] to-cyan-500 rounded-2xl p-8 md:p-12 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Ready to Transform Your Business?
        </h2>
        <p className="text-white/90 mb-6 max-w-2xl mx-auto">
          Join thousands of businesses that trust us with their data analytics needs. 
          Let's build something amazing together.
        </p>
        <button className="bg-white text-[#00C2A8] font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-300">
          Contact Us Today
        </button>
      </div>
    </section>
  );
}
