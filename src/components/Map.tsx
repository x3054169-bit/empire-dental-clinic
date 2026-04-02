import React from 'react';

export default function Map() {
  return (
    <section className="w-full h-[450px] relative">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14723.070277399518!2d75.8390049!3d22.6996949!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fdddf7a8366b%3A0x424363ebb045a39c!2sEMPIRE%20DENTAL%20CLINIC!5e0!3m2!1sen!2sin!4v1775129630573!5m2!1sen!2sin"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Empire Dental Clinic Location"
        className="grayscale hover:grayscale-0 transition-all duration-700"
      ></iframe>
      
      <div className="absolute bottom-8 left-8 right-8 md:left-auto md:right-12 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 max-w-sm pointer-events-none">
        <h4 className="font-bold text-slate-900 mb-2">Empire Dental Clinic</h4>
        <p className="text-sm text-slate-500 leading-relaxed">
          Mahakal Chouraha, 131-M, Khatiwala Tank, Indore, Madhya Pradesh 452014
        </p>
      </div>
    </section>
  );
}
