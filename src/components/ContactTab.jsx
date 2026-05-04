import { useState } from 'react';
import { Mail, User, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export default function ContactTab() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 scroll-smooth">
      <div className="max-w-3xl mx-auto w-full space-y-8">
        
        {/* Header Area */}
        <div className="text-center space-y-3 mt-4">
          <div className="inline-flex p-3 bg-pink-500/10 rounded-2xl text-pink-400 mb-2">
            <Mail size={32} />
          </div>
          <h2 className="text-3xl font-bold text-slate-100">Contact Us</h2>
          <p className="text-slate-400">Have a question or need assistance? Send us a message.</p>
        </div>

        {/* Contact Form */}
        <div className="bg-slate-800/40 backdrop-blur-md border border-slate-700 rounded-3xl p-8 shadow-xl">
          {isSuccess ? (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 animate-in fade-in duration-500">
              <div className="text-green-400 bg-green-400/10 p-4 rounded-full">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="text-2xl font-bold text-slate-100">Message Sent!</h3>
              <p className="text-slate-400 max-w-md">Thank you for reaching out. We have received your message and will get back to you as soon as possible.</p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="mt-6 px-6 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300 ml-1">Your Name</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User size={18} className="text-slate-500 group-focus-within:text-pink-400 transition-colors" />
                    </div>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-slate-900/50 border border-slate-700 text-slate-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500 transition-all placeholder:text-slate-500"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300 ml-1">Email Address</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail size={18} className="text-slate-500 group-focus-within:text-pink-400 transition-colors" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-slate-900/50 border border-slate-700 text-slate-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500 transition-all placeholder:text-slate-500"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-300 ml-1">Subject</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MessageSquare size={18} className="text-slate-500 group-focus-within:text-pink-400 transition-colors" />
                  </div>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-slate-900/50 border border-slate-700 text-slate-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500 transition-all placeholder:text-slate-500"
                    placeholder="How can we help?"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-300 ml-1">Message</label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700 text-slate-200 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500 transition-all placeholder:text-slate-500 resize-none"
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-pink-600 hover:bg-pink-500 disabled:bg-slate-700 disabled:text-slate-400 text-white font-semibold py-4 rounded-xl shadow-lg shadow-pink-500/25 transition-all flex items-center justify-center gap-2 group"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                {!isSubmitting && <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              </button>
            </form>
          )}
        </div>
        
        {/* Quick Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-center">
          <div className="p-6 bg-slate-800/20 rounded-2xl border border-slate-800/50">
            <p className="text-slate-400 text-sm mb-1">Email</p>
            <p className="text-slate-200 font-medium">support@lexai.com</p>
          </div>
          <div className="p-6 bg-slate-800/20 rounded-2xl border border-slate-800/50">
            <p className="text-slate-400 text-sm mb-1">Phone</p>
            <p className="text-slate-200 font-medium">9854762156</p>
          </div>
          <div className="p-6 bg-slate-800/20 rounded-2xl border border-slate-800/50">
            <p className="text-slate-400 text-sm mb-1">Office</p>
            <p className="text-slate-200 font-medium">Lucknow, India</p>
          </div>
        </div>

      </div>
    </div>
  );
}
