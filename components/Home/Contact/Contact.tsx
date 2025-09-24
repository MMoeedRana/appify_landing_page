"use client";

import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-blue-50 to-pink-50">
      <div className="w-[90%] md:w-[80%] mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2
            data-aos="fade-up"
            className="text-2xl md:text-4xl font-bold text-gray-800"
          >
            Get in <span className="text-blue-700">Touch</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="text-gray-600 mt-4 max-w-2xl mx-auto"
          >
            Have questions or need help? Our team is here to assist you anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div
            data-aos="fade-right"
            className="flex flex-col space-y-6 justify-center"
          >
            <div className="flex items-center space-x-4 bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition">
              <FaPhoneAlt className="text-blue-700 text-2xl" />
              <div>
                <h4 className="font-semibold">Phone</h4>
                <p className="text-gray-600">+92 300 1234567</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition">
              <FaEnvelope className="text-pink-600 text-2xl" />
              <div>
                <h4 className="font-semibold">Email</h4>
                <p className="text-gray-600">support@appify.com</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition">
              <FaMapMarkerAlt className="text-green-600 text-2xl" />
              <div>
                <h4 className="font-semibold">Location</h4>
                <p className="text-gray-600">Lahore, Pakistan</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            data-aos="fade-left"
            className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition"
          >
            <form className="space-y-6">
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  placeholder="Write your message"
                  rows={4}
                  className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-900 transition-all duration-200 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
