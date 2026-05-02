import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { motion } from 'framer-motion';
import { useAnimation } from '@/contexts/AnimationContext';
import { staggerContainerVariants, fadeInUpVariants } from '@/lib/animations';
import { useState, useEffect } from 'react';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import emailjs from '@emailjs/browser';

/**
 * DESIGN: Contact / CTA Section
 * - Ink background with cream typography
 * - Left: Contact details (email, socials, location, availability)
 * - Right: Contact form with validation
 * - Form submission saves to Firestore 'inquiries' collection
 * - Success state with checkmark message
 */

export default function CTASection() {
  const ref = useScrollAnimation();
  const { isAnimationEnabled } = useAnimation();
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState<string>('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init('69bxGDfn9Jm5QfgxF');
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.firstName || !formData.email || !formData.service) {
      setFormError('Please fill in all required fields (First Name, Email, Service)');
      return;
    }

    setIsSubmitting(true);
    setFormError(null);

    try {
      // Send email via EmailJS
      await emailjs.send('service_z2slme6', 'template_7bymc8u', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        company: formData.company,
        service: formData.service,
        budget: selectedBudget || 'Not specified',
        message: formData.message,
      });

      // Also save to Firestore for backup
      await addDoc(collection(db, 'inquiries'), {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        company: formData.company,
        service: formData.service,
        budget: selectedBudget || 'Not specified',
        message: formData.message,
        submittedAt: Timestamp.now(),
        read: false,
      });

      // Show success state
      setFormSuccess(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({ firstName: '', lastName: '', email: '', company: '', service: '', message: '' });
        setSelectedBudget('');
        setFormSuccess(false);
      }, 3000);
    } catch (error) {
      console.error('Error sending message:', error);
      setFormError('There was an error sending your message. Please try again or contact us directly at vp739374@gmail.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      ref={ref} 
      id="contact"
      className="relative w-full py-16 sm:py-24 md:py-32 px-4 sm:px-8 bg-ink text-cream"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="mb-12 sm:mb-16 md:mb-20"
          initial={isAnimationEnabled ? 'hidden' : 'visible'}
          whileInView="visible"
          variants={fadeInUpVariants}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-3 mb-4 sm:mb-6">
            <span className="w-8 h-px bg-cream/30" />
            <span className="text-xs tracking-widest uppercase font-normal text-cream/60">
              Get In Touch
            </span>
          </div>
          <h2
            className="text-4xl sm:text-5xl md:text-5xl font-normal leading-tight"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Let's build something <em className="text-wine italic font-normal">great.</em>
          </h2>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12">
          {/* Left Column - Contact Details */}
          <motion.div
            className="md:col-span-2 space-y-8"
            initial={isAnimationEnabled ? 'hidden' : 'visible'}
            whileInView="visible"
            variants={staggerContainerVariants}
            viewport={{ once: true }}
          >
            <motion.p className="text-base text-cream/70 leading-relaxed font-normal" variants={fadeInUpVariants}>
              Whether you have a full brief or just an idea — we'd love to hear from you. Tell us about your project and we'll get back within 24 hours.
            </motion.p>

            {/* Contact Details List */}
            <motion.ul className="space-y-4 text-sm font-normal" variants={staggerContainerVariants}>
              <motion.li className="flex gap-3 border-b border-cream/15 pb-3" variants={fadeInUpVariants}>
                <span className="text-xs tracking-widest uppercase text-cream/50 min-w-16">Email</span>
                <a href="mailto:vp739374@gmail.com" className="text-cream/70 hover:text-wine transition-colors">
                  vp739374@gmail.com
                </a>
              </motion.li>
              <motion.li className="flex gap-3 border-b border-cream/15 pb-3" variants={fadeInUpVariants}>
                <span className="text-xs tracking-widest uppercase text-cream/50 min-w-16">Instagram</span>
                <a 
                  href="https://www.instagram.com/rawsite.co" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cream/70 hover:text-wine transition-colors"
                >
                  @rawsite.co
                </a>
              </motion.li>
              <motion.li className="flex gap-3 border-b border-cream/15 pb-3" variants={fadeInUpVariants}>
                <span className="text-xs tracking-widest uppercase text-cream/50 min-w-16">Location</span>
                <span className="text-cream/70">India — serving clients globally</span>
              </motion.li>
              <motion.li className="flex gap-3 border-b border-cream/15 pb-3" variants={fadeInUpVariants}>
                <span className="text-xs tracking-widest uppercase text-cream/50 min-w-16">Response</span>
                <span className="text-cream/70">Within 24 hours on working days</span>
              </motion.li>
              <motion.li className="flex gap-3" variants={fadeInUpVariants}>
                <span className="text-xs tracking-widest uppercase text-cream/50 min-w-16">Availability</span>
                <span className="text-cream/70">Accepting new projects for 2025</span>
              </motion.li>
            </motion.ul>

            {/* Social Links */}
            <motion.div className="flex gap-3 pt-4" variants={staggerContainerVariants}>
              <a
                href="https://www.instagram.com/rawsite.co"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs tracking-widest uppercase border border-cream/20 text-cream/60 px-3 py-2 hover:border-wine hover:text-wine transition-all"
              >
                Instagram ↗
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            className="md:col-span-3"
            initial={isAnimationEnabled ? 'hidden' : 'visible'}
            whileInView="visible"
            variants={fadeInUpVariants}
            viewport={{ once: true }}
          >
            {!formSuccess ? (
              <div className="bg-cream/5 border border-cream/10 p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-normal mb-1" style={{ fontFamily: "'Instrument Serif', serif" }}>
                  Start a Project
                </h3>
                <p className="text-xs text-cream/50 mb-6 tracking-wide uppercase font-normal">
                  Fill in the details and we'll be in touch shortly.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name Fields */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-xs tracking-widest uppercase text-cream/60 mb-2 font-normal">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        placeholder="John"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="bg-transparent border-b border-cream/20 text-cream placeholder:text-cream/20 focus:border-wine focus:outline-none pb-2 text-sm"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-xs tracking-widest uppercase text-cream/60 mb-2 font-normal">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Smith"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="bg-transparent border-b border-cream/20 text-cream placeholder:text-cream/20 focus:border-wine focus:outline-none pb-2 text-sm"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex flex-col">
                    <label className="text-xs tracking-widest uppercase text-cream/60 mb-2 font-normal">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="you@yourcompany.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="bg-transparent border-b border-cream/20 text-cream placeholder:text-cream/20 focus:border-wine focus:outline-none pb-2 text-sm"
                    />
                  </div>

                  {/* Company */}
                  <div className="flex flex-col">
                    <label className="text-xs tracking-widest uppercase text-cream/60 mb-2 font-normal">Company / Brand</label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Your Company Ltd."
                      value={formData.company}
                      onChange={handleInputChange}
                      className="bg-transparent border-b border-cream/20 text-cream placeholder:text-cream/20 focus:border-wine focus:outline-none pb-2 text-sm"
                    />
                  </div>

                  {/* Service Select */}
                  <div className="flex flex-col">
                    <label className="text-xs tracking-widest uppercase text-cream/60 mb-2 font-normal">Service Needed *</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      required
                      className="bg-ink border-b border-cream/20 text-cream focus:border-wine focus:outline-none pb-2 text-sm"
                    >
                      <option value="" className="bg-ink">Select a service...</option>
                      <option value="Web Design & UI/UX" className="bg-ink">Web Design & UI/UX</option>
                      <option value="Web Development" className="bg-ink">Web Development</option>
                      <option value="Brand Identity" className="bg-ink">Brand Identity</option>
                      <option value="Motion & Interaction" className="bg-ink">Motion & Interaction</option>
                      <option value="E-commerce Store" className="bg-ink">E-commerce Store</option>
                      <option value="Maintenance & Support" className="bg-ink">Maintenance & Support</option>
                      <option value="Full Digital Package" className="bg-ink">Full Digital Package</option>
                      <option value="Not sure yet" className="bg-ink">Not sure yet</option>
                    </select>
                  </div>

                  {/* Budget Select */}
                  <div className="flex flex-col">
                    <label className="text-xs tracking-widest uppercase text-cream/60 mb-3 font-normal">Estimated Budget</label>
                    <div className="flex flex-wrap gap-2">
                      {['Under ₹50k', '₹50k–₹1L', '₹1L–₹3L', '₹3L+', "Let's discuss"].map((budget) => (
                        <button
                          key={budget}
                          type="button"
                          onClick={() => setSelectedBudget(budget)}
                          className={`text-xs px-3 py-2 border transition-all ${
                            selectedBudget === budget
                              ? 'border-wine text-cream bg-wine/20'
                              : 'border-cream/20 text-cream/70 hover:border-cream/40'
                          }`}
                        >
                          {budget}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col pt-2">
                    <label className="text-xs tracking-widest uppercase text-cream/60 mb-2 font-normal">Tell Us About Your Project</label>
                    <textarea
                      name="message"
                      placeholder="Describe your goals, timeline, and anything that would help us understand what you're building..."
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className="bg-transparent border-b border-cream/20 text-cream placeholder:text-cream/20 focus:border-wine focus:outline-none pb-2 text-sm resize-none"
                    />
                  </div>

                  {/* Error Message */}
                  {formError && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-200 text-xs p-3 rounded">
                      {formError}
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="text-xs tracking-widest uppercase font-medium px-6 py-3 bg-wine text-cream hover:bg-wine-deep disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 mt-6 w-full sm:w-auto"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Enquiry →'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-12 sm:py-16">
                <div className="text-6xl text-wine mb-4">✓</div>
                <h3 className="text-2xl font-normal mb-3" style={{ fontFamily: "'Instrument Serif', serif" }}>
                  Message Sent!
                </h3>
                <p className="text-cream/60 text-sm">
                  We'll review your project details and get back to you within 24 hours.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
