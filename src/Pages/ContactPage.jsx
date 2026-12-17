import { useState, useEffect } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { FiMail, FiMapPin, FiPhone, FiSend, FiCheckCircle, FiCalendar } from "react-icons/fi";
import CalFloatingButton from "../Components/CalFloatingButton";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  useEffect(() => {
    document.body.setAttribute("data-page", "contact");
    return () => {
      document.body.removeAttribute("data-page");
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailto = `mailto:piyushchokker@gmail.com?subject=${encodeURIComponent(
      formData.subject || "Portfolio Contact: " + formData.name
    )}&body=${encodeURIComponent(
      `From: ${formData.name} (${formData.email})\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailto;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#333333] flex flex-col justify-between">
      <div>
        <Header />

        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="border-b border-gray-200 pb-6 mb-10">
            <span className="text-xs font-bold text-[#F15A23] uppercase tracking-widest block mb-1">
              Connect & Inquire
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#333333]">
              Contact Piyush Chokker
            </h1>
            <p className="text-[#666666] text-base mt-2 max-w-3xl leading-relaxed">
              Have an AI project, full-time engineering opportunity, research discussion, or technical question? Feel free to reach out directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-12 items-start">
            {/* Left: Contact Form */}
            <div className="border border-gray-200 rounded p-6 sm:p-8 bg-[#fcfcfc] shadow-sm">
              <h2 className="text-xl font-bold text-[#333333] border-b border-[#F15A23] pb-2 mb-6">
                Send a Message
              </h2>

              {submitted ? (
                <div className="p-6 bg-green-50 border border-green-200 rounded text-center">
                  <FiCheckCircle className="text-green-600 text-3xl mx-auto mb-2" />
                  <h3 className="font-bold text-green-900 text-lg">Thank You!</h3>
                  <p className="text-green-800 text-sm mt-1">
                    Your email client has been prepared. You can also reach me directly at{" "}
                    <a href="mailto:piyushchokker@gmail.com" className="underline font-semibold">
                      piyushchokker@gmail.com
                    </a>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:border-[#F15A23] focus:outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. john@example.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:border-[#F15A23] focus:outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. AI Engineering Opportunity / Collaboration"
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:border-[#F15A23] focus:outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your note here..."
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:border-[#F15A23] focus:outline-none text-sm"
                    />
                  </div>

                  <button type="submit" className="btn-accent w-full justify-center py-2.5 mt-2">
                    <FiSend size={14} />
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Right: Direct Coordinates */}
            <div className="space-y-6">

              <div className="border border-gray-200 rounded p-6 bg-[#fafafa] shadow-sm">
                <h3 className="text-base font-bold text-[#333333] border-b border-[#F15A23] pb-2 mb-4">
                  Direct Contact Information
                </h3>
                <div className="space-y-4 text-sm text-[#444444]">
                  <div>
                    <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider block">
                      Email
                    </span>
                    <a
                      href="mailto:piyushchokker@gmail.com"
                      className="text-[#333333] font-semibold hover:text-[#F15A23]"
                    >
                      piyushchokker@gmail.com
                    </a>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider block">
                      Phone / WhatsApp
                    </span>
                    <a
                      href="tel:+918826430310"
                      className="text-[#333333] font-semibold hover:text-[#F15A23]"
                    >
                      +91 8826430310
                    </a>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider block">
                      Location
                    </span>
                    <span className="text-[#333333]">Gurugram, Haryana, India</span>
                  </div>

                  <div className="pt-3 border-t border-gray-200">
                    <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider block mb-2">
                      Social Profiles
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href="https://github.com/piyushchokker"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-circle-btn"
                        title="GitHub"
                      >
                        <FaGithub size={13} />
                      </a>
                      <a
                        href="https://www.linkedin.com/in/piyushchokker/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-circle-btn"
                        title="LinkedIn"
                      >
                        <FaLinkedinIn size={13} />
                      </a>
                      <a
                        href="https://x.com/piyushchokker"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-circle-btn"
                        title="Twitter / X"
                      >
                        <FaXTwitter size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Snapshot Availability Box */}
              <div className="snapshot-card">
                <div className="snapshot-header">
                  <h5>Current Availability</h5>
                </div>
                <div className="snapshot-text">
                  <ul>
                    <li>Open for Full-time AI Engineer & Full Stack roles</li>
                    <li>Available for consulting on Production RAG systems</li>
                    <li>Based in Gurugram / open to hybrid and remote roles</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <CalFloatingButton />
      <Footer />
    </div>
  );
}
