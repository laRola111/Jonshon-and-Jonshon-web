import React, { useState } from 'react';
import { businessData } from '../data/business';
import { Phone, Mail, MessageSquare, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import logoImg from '../assets/logo.png';

export function Process() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-brand-black border-y border-white/5 relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12 md:mb-20">
          <div className="w-12 h-0.5 bg-brand-gold mx-auto mb-4 md:mb-6"></div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight">A Simple Process</h2>
          <p className="text-base md:text-lg text-brand-gray max-w-2xl mx-auto">From initial contact to the final stone laid.</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-6 md:gap-0 relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-white/10 -translate-y-1/2 z-0"></div>
          
          {businessData.process.map((p, i) => (
            <div key={i} className="flex-1 relative z-10 px-0 md:px-4 group">
              <div className="bg-brand-black border border-white/10 p-6 md:p-8 h-full hover:border-brand-gold/50 transition-colors duration-300 relative">
                <span className="text-5xl md:text-6xl font-bold text-brand-gold opacity-10 absolute top-4 right-4 group-hover:opacity-30 transition-opacity pointer-events-none">{p.step}</span>
                <span className="text-brand-gold font-bold text-xs md:text-sm tracking-widest uppercase mb-3 md:mb-4 block">{p.step}</span>
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-white pr-8">{p.title}</h3>
                <p className="text-brand-gray text-sm md:text-base leading-relaxed">{p.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-brand-black relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-10 md:gap-16 lg:gap-24">
          <div className="w-full lg:w-1/2 relative">
            <div className="hidden md:block absolute inset-0 bg-brand-gold/8 translate-x-4 -translate-y-4 border border-brand-gold/20 pointer-events-none"></div>
            <img
              src={businessData.images.about}
              alt="Jonshon and Jonshon masonry craftsmanship"
              className="w-full h-auto aspect-square object-cover shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-1000"
              loading="lazy"
            />
            <div className="hidden md:block absolute -bottom-4 -left-4 w-20 h-20 border-b-2 border-l-2 border-brand-gold z-20 opacity-60 pointer-events-none"></div>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="w-12 h-0.5 bg-brand-gold mb-4 md:mb-6"></div>
            <span className="text-brand-red text-xs font-bold uppercase tracking-widest mb-3 md:mb-4 block">About Us</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 md:mb-8 text-white tracking-tight leading-tight">
              Quality Masonry.<br />Thoughtful Craftsmanship.
            </h2>
            <p className="text-base md:text-lg text-brand-gray mb-4 md:mb-6 leading-relaxed">
              Based in {businessData.location}, Jonshon and Jonshon Retaining Walls Solutions provides expert masonry, stonework, and outdoor construction services tailored to residential properties.
            </p>
            <p className="text-base md:text-lg text-brand-gray mb-8 md:mb-10 leading-relaxed">
              We specialize in retaining walls, repairs, additions, and custom outdoor installations. Our focus is on delivering structurally sound and visually striking stonework that stands the test of time.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-5 mb-8 md:mb-10">
              {businessData.whyChooseUs.map((reason, i) => (
                <div key={i} className="flex items-center gap-3 md:gap-4">
                  <div className="w-1.5 h-1.5 bg-brand-gold flex-shrink-0"></div>
                  <span className="text-brand-white-soft font-medium tracking-wide text-sm">{reason}</span>
                </div>
              ))}
            </div>
            <a href="#contact" className="inline-flex items-center gap-3 bg-transparent border border-brand-gold/40 hover:border-brand-gold text-brand-gold hover:text-white hover:bg-brand-gold/10 px-6 md:px-8 py-3.5 md:py-4 rounded-sm font-bold transition-all duration-300 tracking-wide text-sm uppercase">
              Work With Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    project: 'Retaining Wall',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/5931b8350fa72d4b521f16c910559c9d', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `Nueva solicitud de cotización de ${formData.name}`,
          _template: 'table',
          _captcha: 'false',
          Nombre: formData.name,
          Telefono: formData.phone,
          Email: formData.email || 'No proporcionado',
          Tipo_Proyecto: formData.project,
          Mensaje: formData.message || 'Sin mensaje adicional'
        })
      });

      const data = await response.json();

      if (response.ok && (data.success === 'true' || data.success === true || response.status === 200)) {
        setStatus('success');
        setFormData({ name: '', phone: '', email: '', project: 'Retaining Wall', message: '' });
      } else if (data.message && data.message.toLowerCase().includes('activation')) {
        setStatus('needs-activation');
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'No se pudo enviar el formulario.');
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      setStatus('error');
      setErrorMessage('Error de conexión al enviar el mensaje.');
    }
  };

  return (
    <section id="contact" className="bg-brand-black relative">
      <div className="bg-brand-red py-14 md:py-20 text-center relative border-b border-brand-red-dark">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-white tracking-tight">Ready to Transform Your Property?</h2>
          <p className="text-sm sm:text-base md:text-lg text-brand-white-soft max-w-2xl mx-auto mb-8 md:mb-10">
            Request a free estimate today and let's start planning your custom masonry project.
          </p>
          <div className="w-12 h-0.5 bg-brand-gold mx-auto"></div>
        </div>
      </div>
      <div className="py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 md:gap-16 lg:gap-24">
            <div className="w-full lg:w-5/12">
              <span className="text-brand-gold font-bold uppercase tracking-widest text-xs mb-4 block">Contact Information</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 md:mb-8 text-white tracking-tight">Let's Build</h2>
              <p className="text-brand-gray text-base md:text-lg mb-10 md:mb-12 leading-relaxed">
                Reach out to discuss your masonry, retaining wall, or stonework project. We'll review your needs and provide a comprehensive estimate.
              </p>
              <div className="space-y-3 md:space-y-6">
                <a href={`tel:${businessData.phone.replace(/[^0-9+]/g, "")}`} className="group flex items-center gap-4 md:gap-6 p-3 md:p-4 border border-transparent hover:border-white/10 transition-colors rounded-sm">
                  <div className="text-brand-red group-hover:text-brand-gold transition-colors flex-shrink-0"><Phone size={24} strokeWidth={1.5} /></div>
                  <div className="min-w-0">
                    <span className="block text-xs text-brand-gray font-bold uppercase tracking-widest mb-1">Call Us</span>
                    <span className="text-base md:text-xl font-bold text-white tracking-wide truncate block">{businessData.phone}</span>
                  </div>
                </a>
                <a href={businessData.whatsapp} target="_blank" rel="noreferrer" className="group flex items-center gap-4 md:gap-6 p-3 md:p-4 border border-transparent hover:border-white/10 transition-colors rounded-sm">
                  <div className="text-brand-red group-hover:text-brand-gold transition-colors flex-shrink-0"><MessageSquare size={24} strokeWidth={1.5} /></div>
                  <div className="min-w-0">
                    <span className="block text-xs text-brand-gray font-bold uppercase tracking-widest mb-1">WhatsApp</span>
                    <span className="text-base md:text-xl font-bold text-white tracking-wide truncate block">{businessData.phone}</span>
                  </div>
                </a>
                <a href={`mailto:${businessData.email}`} className="group flex items-center gap-4 md:gap-6 p-3 md:p-4 border border-transparent hover:border-white/10 transition-colors rounded-sm">
                  <div className="text-brand-red group-hover:text-brand-gold transition-colors flex-shrink-0"><Mail size={24} strokeWidth={1.5} /></div>
                  <div className="min-w-0">
                    <span className="block text-xs text-brand-gray font-bold uppercase tracking-widest mb-1">Email</span>
                    <span className="text-sm md:text-base font-bold text-white tracking-wide truncate block">{businessData.email}</span>
                  </div>
                </a>
              </div>

              {/* Social Media Links */}
              <div className="mt-8 md:mt-10 pt-6 border-t border-white/10">
                <span className="block text-xs text-brand-gold font-bold uppercase tracking-widest mb-4">Follow Us</span>
                <div className="flex items-center gap-4">
                  {businessData.facebook && (
                    <a
                      href={businessData.facebook}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Facebook"
                      className="flex items-center justify-center w-11 h-11 rounded-sm bg-white/5 border border-white/10 text-brand-gray hover:text-white hover:border-brand-gold hover:bg-brand-gold/10 transition-all duration-300"
                    >
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>
                  )}
                  {businessData.instagram && (
                    <a
                      href={businessData.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      className="flex items-center justify-center w-11 h-11 rounded-sm bg-white/5 border border-white/10 text-brand-gray hover:text-white hover:border-brand-gold hover:bg-brand-gold/10 transition-all duration-300"
                    >
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="w-full lg:w-7/12">
              <div className="bg-brand-black-elevated border border-white/10 p-6 sm:p-8 md:p-12 relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-brand-gold"></div>
                <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-white tracking-wide">Request an Estimate</h3>

                {status === 'success' ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 mb-2">
                      <CheckCircle size={36} />
                    </div>
                    <h4 className="text-xl font-bold text-white">¡Mensaje Enviado con Éxito!</h4>
                    <p className="text-brand-gray text-sm md:text-base max-w-md mx-auto">
                      Hemos recibido tu información en <span className="text-brand-gold font-semibold">{businessData.email}</span>. Nos pondremos en contacto contigo lo más pronto posible.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-6 inline-block bg-white/10 hover:bg-white/20 text-white font-medium px-6 py-2.5 rounded-sm transition-colors text-sm uppercase tracking-wider"
                    >
                      Enviar otra solicitud
                    </button>
                  </div>
                ) : status === 'needs-activation' ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/10 text-amber-400 mb-2">
                      <AlertCircle size={36} />
                    </div>
                    <h4 className="text-xl font-bold text-white">Activación Requerida</h4>
                    <p className="text-brand-gray text-sm md:text-base max-w-md mx-auto">
                      FormSubmit ha enviado un correo a <span className="text-brand-gold font-semibold">{businessData.email}</span> con un botón para <strong>"Activate Form"</strong>.
                    </p>
                    <p className="text-xs text-brand-gray-dark max-w-md mx-auto">
                      Por favor abre ese correo y haz clic en el botón de confirmación una sola vez. Luego de eso, todas las solicitudes llegarán directamente a tu bandeja de entrada.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-4 inline-block bg-white/10 hover:bg-white/20 text-white font-medium px-6 py-2.5 rounded-sm transition-colors text-sm uppercase tracking-wider"
                    >
                      Volver al formulario
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    {status === 'error' && (
                      <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 text-red-400 rounded-sm flex items-start gap-3 text-sm">
                        <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold">Ocurrió un error al enviar el formulario.</p>
                          <p className="text-xs text-red-300/80 mt-1">{errorMessage || 'Por favor intenta nuevamente o comunícate directamente por teléfono o WhatsApp.'}</p>
                        </div>
                      </div>
                    )}

                    <div className="space-y-5 md:space-y-6">
                      <div>
                        <label htmlFor="name" className="block text-xs font-bold text-brand-gray uppercase tracking-widest mb-2">Name *</label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 md:py-4 bg-brand-black border border-white/15 text-white placeholder-brand-gray-dark focus:ring-0 focus:border-brand-red outline-none transition-colors text-sm md:text-base"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-xs font-bold text-brand-gray uppercase tracking-widest mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          id="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 md:py-4 bg-brand-black border border-white/15 text-white placeholder-brand-gray-dark focus:ring-0 focus:border-brand-red outline-none transition-colors text-sm md:text-base"
                          placeholder="Your phone number"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-xs font-bold text-brand-gray uppercase tracking-widest mb-2">Email Address</label>
                        <input
                          type="email"
                          id="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 md:py-4 bg-brand-black border border-white/15 text-white placeholder-brand-gray-dark focus:ring-0 focus:border-brand-red outline-none transition-colors text-sm md:text-base"
                          placeholder="Your email address"
                        />
                      </div>
                      <div>
                        <label htmlFor="project" className="block text-xs font-bold text-brand-gray uppercase tracking-widest mb-2">Project Type</label>
                        <select
                          id="project"
                          value={formData.project}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 md:py-4 bg-brand-black border border-white/15 text-white focus:ring-0 focus:border-brand-red outline-none transition-colors appearance-none rounded-none text-sm md:text-base"
                        >
                          <option className="bg-brand-black text-white" value="Retaining Wall">Retaining Wall</option>
                          <option className="bg-brand-black text-white" value="Stonework / Masonry">Stonework / Masonry</option>
                          <option className="bg-brand-black text-white" value="Repair / Addition">Repair / Addition</option>
                          <option className="bg-brand-black text-white" value="Other Outdoor Construction">Other Outdoor Construction</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="message" className="block text-xs font-bold text-brand-gray uppercase tracking-widest mb-2">Message</label>
                        <textarea
                          id="message"
                          rows="4"
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 md:py-4 bg-brand-black border border-white/15 text-white placeholder-brand-gray-dark focus:ring-0 focus:border-brand-red outline-none transition-colors resize-none text-sm md:text-base"
                          placeholder="Tell us about your project..."
                        ></textarea>
                      </div>
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="w-full bg-brand-red hover:bg-brand-red-light disabled:opacity-50 text-white font-bold py-4 md:py-5 mt-2 md:mt-4 transition-colors text-base md:text-lg tracking-wide flex items-center justify-center gap-2"
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 className="animate-spin" size={20} />
                            <span>Enviando...</span>
                          </>
                        ) : (
                          <span>Submit Request</span>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-black text-brand-gray py-12 md:py-16 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-12">
          <div className="sm:col-span-2">
            <a href="#home" className="flex items-center mb-5 md:mb-6 group">
              <img src={logoImg} alt="Jonshon & Jonshon Logo" className="h-8 sm:h-10 md:h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300" />
            </a>
            <p className="mb-6 max-w-xs md:max-w-sm leading-relaxed text-sm">
              Premium retaining walls and custom masonry solutions in {businessData.location}. Built to last, designed to stand out.
            </p>
            <div className="flex items-center gap-3">
              {businessData.facebook && (
                <a
                  href={businessData.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 flex items-center justify-center rounded-sm bg-white/5 border border-white/10 hover:border-brand-gold hover:text-white hover:bg-brand-gold/10 transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              )}
              {businessData.instagram && (
                <a
                  href={businessData.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 flex items-center justify-center rounded-sm bg-white/5 border border-white/10 hover:border-brand-gold hover:text-white hover:bg-brand-gold/10 transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              )}
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 md:mb-6 uppercase tracking-widest text-xs">Services</h4>
            <ul className="space-y-3 md:space-y-4 text-sm">
              <li><a href="#services" className="hover:text-brand-gold transition-colors">Retaining Walls</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors">Custom Stonework</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors">Repairs & Additions</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 md:mb-6 uppercase tracking-widest text-xs">Contact</h4>
            <ul className="space-y-3 md:space-y-4 text-sm">
              <li className="flex items-center gap-2 min-w-0"><Phone size={14} className="text-brand-gold flex-shrink-0" /> <span className="truncate">{businessData.phone}</span></li>
              <li className="flex items-center gap-2 min-w-0"><Mail size={14} className="text-brand-gold flex-shrink-0" /> <span className="truncate text-xs sm:text-sm">{businessData.email}</span></li>
              <li className="flex items-center gap-2 pt-2 border-t border-white/10 text-brand-white-soft">{businessData.location}</li>
            </ul>
          </div>
        </div>
        <div className="pt-6 md:pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs tracking-wide gap-3 md:gap-0">
          <p className="text-center md:text-left">&copy; {year} {businessData.businessName}. All rights reserved.</p>
          <a href="#home" className="text-brand-gold hover:text-white transition-colors uppercase tracking-widest">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
