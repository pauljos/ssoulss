---
layout: product-page
title: Contact
published: false  # older draft of the live page, kept for reference
---

<!-- Hero Section -->
<section class="product-hero">
  <div class="hero-container">
    <div class="hero-content">
      <div class="hero-badges">
        <span class="hero-badge">✉️ Quick Response</span>
        <span class="hero-badge">🌍 Global Support</span>
      </div>
      <h1>Get in touch with us</h1>
      <p>We're excited to hear about your project. Use the form to share a brief outline and we'll reply within 2 business days.</p>
    </div>
    <div class="hero-image">
      <div style="width: 100%; max-width: 400px; padding: 40px; background: rgba(255, 255, 255, 0.1); border-radius: 16px; backdrop-filter: blur(10px);">
        <div style="font-size: 120px; text-align: center;">✉️</div>
      </div>
    </div>
  </div>
</section>

<!-- Contact Form Section -->
<section class="features-section">
  <div class="section-container">
    <div style="max-width: 800px; margin: 0 auto;">
      <div class="feature-box" style="padding: 48px;">
        <h2 style="margin-top: 0; margin-bottom: 24px; font-size: 28px; font-weight: 700; color: #0f172a;">Send us a message</h2>
        
        <form action="https://formspree.io/f/xanrgpld" method="POST" style="display: flex; flex-direction: column; gap: 20px;">
          <div>
            <label for="name" style="display: block; margin-bottom: 8px; color: #0f172a; font-weight: 600; font-size: 15px;">Name *</label>
            <input 
              id="name" 
              name="name" 
              required 
              style="width: 100%; box-sizing: border-box; padding: 12px 16px; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 15px; background: #ffffff; font-family: 'Inter', sans-serif;"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label for="email" style="display: block; margin-bottom: 8px; color: #0f172a; font-weight: 600; font-size: 15px;">Work Email *</label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              required 
              style="width: 100%; box-sizing: border-box; padding: 12px 16px; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 15px; background: #ffffff; font-family: 'Inter', sans-serif;"
              placeholder="you@company.com"
            />
          </div>

          <div>
            <label for="company" style="display: block; margin-bottom: 8px; color: #0f172a; font-weight: 600; font-size: 15px;">Company</label>
            <input 
              id="company" 
              name="company" 
              style="width: 100%; box-sizing: border-box; padding: 12px 16px; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 15px; background: #ffffff; font-family: 'Inter', sans-serif;"
              placeholder="Your company name"
            />
          </div>

          <div>
            <label for="message" style="display: block; margin-bottom: 8px; color: #0f172a; font-weight: 600; font-size: 15px;">Message *</label>
            <textarea 
              id="message" 
              name="message" 
              rows="6" 
              required 
              style="width: 100%; box-sizing: border-box; padding: 12px 16px; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 15px; background: #ffffff; resize: vertical; font-family: 'Inter', sans-serif;"
              placeholder="Tell us about your project..."
            ></textarea>
          </div>

          <div style="display: flex; justify-content: flex-end; margin-top: 8px;">
            <button 
              type="submit" 
              style="padding: 14px 32px; font-size: 16px; border-radius: 10px; font-weight: 600; background: #2563eb; color: #ffffff; border: none; cursor: pointer; transition: all 0.3s; font-family: 'Inter', sans-serif;"
              onmouseover="this.style.background='#1d4ed8'; this.style.transform='translateY(-2px)'; this.style.boxShadow='0 8px 24px rgba(37, 99, 235, 0.3)';"
              onmouseout="this.style.background='#2563eb'; this.style.transform='translateY(0)'; this.style.boxShadow='none';"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</section>

<!-- Locations Section -->
<section class="gallery-section">
  <div class="section-container">
    <h2 class="section-title">Our locations</h2>
    <p class="section-subtitle">We operate with distributed teams and local delivery in key regions</p>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; margin-top: 48px; max-width: 800px; margin-left: auto; margin-right: auto;">
      <div class="feature-box" style="text-align: center;">
        <div style="font-size: 64px; margin-bottom: 16px;">🇮🇳</div>
        <h3>India</h3>
        <p style="font-size: 15px; color: #64748b; margin-bottom: 16px;">Local delivery & engineering</p>
        <div style="font-size: 14px; color: #475569; line-height: 1.6;">
          <p style="margin: 0;">Monday - Friday</p>
          <p style="margin: 0;">09:00 - 18:00 IST</p>
        </div>
      </div>
      <div class="feature-box" style="text-align: center;">
        <div style="font-size: 64px; margin-bottom: 16px;">🇬🇧</div>
        <h3>United Kingdom</h3>
        <p style="font-size: 15px; color: #64748b; margin-bottom: 16px;">Client services & partnerships</p>
        <div style="font-size: 14px; color: #475569; line-height: 1.6;">
          <p style="margin: 0;">Monday - Friday</p>
          <p style="margin: 0;">09:00 - 18:00 GMT</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Hours Section -->
<section class="features-section">
  <div class="section-container">
    <div class="feature-box" style="max-width: 800px; margin: 0 auto; padding: 40px; text-align: center; background: linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%); border: 1px solid #cbd5e1;">
      <div style="font-size: 48px; margin-bottom: 16px;">⏰</div>
      <h3 style="margin: 0 0 16px 0; font-size: 24px;">Support Hours</h3>
      <p style="color: #475569; font-size: 16px; line-height: 1.6; margin: 0;">
        Our teams operate Monday to Friday, 09:00 — 18:00 local time. For urgent requests, please submit the form and mark the message "Urgent" — we'll prioritise these requests.
      </p>
    </div>
  </div>
</section>

<!-- CTA Section -->
<section class="cta-section">
  <div class="cta-container">
    <h2>Prefer to schedule a call?</h2>
    <p>Book a discovery call with our team to discuss your project in detail.</p>
    <div class="hero-buttons">
      <a href="/request-demo/" class="btn-hero btn-hero-white">Schedule a Call</a>
      <a href="/about/" class="btn-hero btn-hero-outline">Learn About Us</a>
    </div>
  </div>
</section>
