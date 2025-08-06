import { FaLinkedin, FaGithub } from 'react-icons/fa';
import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // You can integrate with an email service or backend here
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 bg-[#0c0f11]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-white mb-12 tracking-wider text-center">
          CONTACT
        </h2>
        <div className="relative max-w-xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
            {/* Form on the left */}
            <div className="flex-1 max-w-md w-full mx-auto md:mx-0">
              <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
                {submitted ? (
                  <div className="text-green-400 text-center text-lg font-semibold">
                    Thank you for reaching out! I will get back to you soon.
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-gray-300 mb-2" htmlFor="name">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 rounded bg-[#181b1f] border border-gray-700 text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2" htmlFor="email">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 rounded bg-[#181b1f] border border-gray-700 text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2" htmlFor="message">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-2 rounded bg-[#181b1f] border border-gray-700 text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-tr from-orange-500 via-pink-500 to-purple-600 text-white font-semibold py-2 rounded hover:opacity-90 transition"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
            {/* Icons on the right, horizontal */}
            <div className="flex flex-row items-center justify-center gap-8 md:gap-8 mt-8 md:mt-0">
              <a
                href="https://www.linkedin.com/in/zeeshan-ali-2620512a4/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 transition-colors duration-200 text-3xl hover:text-blue-500"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://github.com/ZeeeAli"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-200 text-3xl"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;