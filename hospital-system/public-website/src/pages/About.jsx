import React from 'react';
import { FaPhoneAlt, FaClock, FaMapMarkerAlt, FaQuoteLeft, FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

const AboutPage = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Top Header Info */}
      <div className="bg-white py-2 border-b hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm text-blue-900 font-medium">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><FaPhoneAlt className="text-blue-400"/> EMERGENCY: +252 61X XXXXXX</span>
            <span className="flex items-center gap-2"><FaClock className="text-blue-400"/> WORK HOURS: 08:00 - 20:00 Everyday</span>
            <span className="flex items-center gap-2"><FaMapMarkerAlt className="text-blue-400"/> LOCATION: 123 Street, Mogadishu</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-[#1e2756] text-white py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-widest">MED<span className="text-blue-400">ICAL</span></h1>
          <div className="hidden md:flex gap-8 text-sm uppercase">
            <a href="#" className="hover:text-blue-400 transition">Home</a>
            <a href="#" className="text-blue-400 underline underline-offset-8">About us</a>
            <a href="#" className="hover:text-blue-400 transition">Services</a>
            <a href="#" className="hover:text-blue-400 transition">Doctors</a>
            <a href="#" className="hover:text-blue-400 transition">News</a>
            <a href="#" className="hover:text-blue-400 transition">Contact</a>
          </div>
          <button className="bg-blue-100 text-[#1e2756] px-6 py-2 rounded-full font-bold text-sm">APPOINTMENT</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-64 bg-cover bg-center flex items-center" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80')" }}>
        <div className="absolute inset-0 bg-blue-900/40"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl font-bold text-white">About us</h2>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80" 
            alt="Doctors" className="rounded-lg shadow-xl w-full h-[400px] object-cover" />
        </div>
        <div>
          <h4 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-2">Welcome to Hospital Name</h4>
          <h2 className="text-4xl font-bold text-blue-900 mb-6 leading-tight">Best Care for Your <br/> Good Health</h2>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <ul className="space-y-2 font-medium">
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> A Passion for Healing</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> All our Best</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> Always Caring</li>
            </ul>
            <ul className="space-y-2 font-medium">
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> 5-Star Care</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> Believe in Us</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> A Legacy of Excellence</li>
            </ul>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque placerat scelerisque felis vitae tortor augue. 
            Quisque placerat scelerisque felis vitae tortor augue.
          </p>
        </div>
      </section>

      {/* Testimonial Section (The Dark Blue Quote) */}
      <section className="bg-[#1e2756] py-24 text-center text-white relative overflow-hidden">
         <div className="container mx-auto px-4 max-w-3xl">
            <FaQuoteLeft className="text-4xl text-blue-400 mx-auto mb-6 opacity-50"/>
            <p className="text-xl italic mb-6">
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque placerat scelerisque felis vitae tortor augue. 
              Vivamus elementum semper augue. Nulla nec enim."
            </p>
            <div className="w-12 h-1 bg-white mx-auto mb-4"></div>
            <h5 className="font-bold">John Doe</h5>
            <div className="flex justify-center gap-2 mt-4">
              <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
              <span className="w-2 h-2 bg-white rounded-full opacity-50"></span>
              <span className="w-2 h-2 bg-white rounded-full opacity-50"></span>
            </div>
         </div>
      </section>

      {/* Our Doctors */}
      <section className="py-20 bg-gray-50 text-center">
        <h4 className="text-blue-500 font-bold uppercase text-sm mb-2">Trusted Care</h4>
        <h2 className="text-4xl font-bold text-blue-900 mb-12">Our Doctors</h2>
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((doc) => (
            <div key={doc} className="bg-white rounded-lg overflow-hidden shadow-md group">
              <img src={`https://i.pravatar.cc/300?img=${doc+10}`} alt="Doctor" className="w-full h-64 object-cover"/>
              <div className="p-6 bg-blue-50">
                <h5 className="font-bold text-lg">Doctor's Name</h5>
                <p className="text-blue-900 font-bold uppercase text-xs mb-4 tracking-tighter">NEUROLOGY</p>
                <div className="flex justify-center gap-4 text-blue-900 mb-6">
                  <FaFacebookF className="cursor-pointer hover:text-blue-400"/>
                  <FaTwitter className="cursor-pointer hover:text-blue-400"/>
                  <FaLinkedinIn className="cursor-pointer hover:text-blue-400"/>
                </div>
                <button className="w-full bg-[#1e2756] text-white py-2 text-sm uppercase font-bold group-hover:bg-blue-600 transition">View Profile</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 container mx-auto px-4 grid md:grid-cols-4 gap-4">
        {[
          { title: "EMERGENCY", info: "(212) 600-000", bg: "bg-blue-100", text: "text-blue-900" },
          { title: "LOCATION", info: "123 Street Name", bg: "bg-[#1e2756]", text: "text-white" },
          { title: "EMAIL", info: "hello@med.com", bg: "bg-blue-100", text: "text-blue-900" },
          { title: "WORKING HOURS", info: "08:00 - 20:00", bg: "bg-blue-100", text: "text-blue-900" }
        ].map((item, i) => (
          <div key={i} className={`${item.bg} ${item.text} p-8 rounded-lg text-center`}>
            <h6 className="font-bold mb-2">{item.title}</h6>
            <p className="text-sm opacity-90">{item.info}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="bg-[#1e2756] text-white py-16">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6">MED<span className="text-blue-400">ICAL</span></h2>
            <p className="text-gray-400 text-sm leading-relaxed">Leading the Way in Medical Excellence, Trusted Care.</p>
          </div>
          <div>
            <h6 className="font-bold mb-6">Important Links</h6>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>Appointment</li>
              <li>Doctors</li>
              <li>Services</li>
              <li>About Us</li>
            </ul>
          </div>
          <div>
            <h6 className="font-bold mb-6">Contact Us</h6>
            <p className="text-gray-400 text-sm">Call: +252 61XXXXXX</p>
            <p className="text-gray-400 text-sm">Email: info@medical.com</p>
          </div>
          <div>
            <h6 className="font-bold mb-6">Newsletter</h6>
            <div className="flex">
              <input type="text" placeholder="Enter your email" className="bg-blue-900/50 p-3 flex-1 text-sm outline-none border border-blue-800" />
              <button className="bg-blue-400 p-3 px-6">Send</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;