import React from 'react';
import { MapPin, Camera, MessageCircle, Mail, Phone } from 'lucide-react';

export default function Footer({ content, footerLogoRef, navigationLogo }) {
  const { address, hours, founders, contact } = content;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-logo-big">
            <div className="footer-logo-inner" ref={footerLogoRef}>
              <img src={navigationLogo} alt="Rústica" />
            </div>
          </div>
          <p className="footer-tagline">{content.tagline}</p>
        </div>

        <div className="footer-grid">
          <div>
            <h4>{address.title}</h4>
            <p dangerouslySetInnerHTML={{ __html: address.text.replace(/\n/g, '<br/>') }} />
            <a href={address.mapLink} 
               target="_blank" rel="noopener noreferrer"
               className="footer-map-link">
              <MapPin size={14} /> Ver no Mapa
            </a>
          </div>
          <div>
            <h4>{hours.title}</h4>
            {hours.days.map((item, i) => (
              <p key={i} style={{ marginTop: i > 0 ? '1rem' : 0 }}>
                {item.label}<br/>{item.time}
              </p>
            ))}
          </div>
          <div>
            <h4>{founders.title}</h4>
            <p>{founders.names.join('\n')}</p>
            <p dangerouslySetInnerHTML={{ __html: founders.names.join('<br/>') }} />
          </div>
          <div>
            <h4>{contact.title}</h4>
            <div className="social-icons">
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="social-icon" title="Instagram"><Camera size={18} /></a>
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="social-icon" title="WhatsApp"><MessageCircle size={18} /></a>
              <a href={`mailto:${contact.email}`} className="social-icon" title="E-mail"><Mail size={18} /></a>
            </div>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer"
               style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '1.5rem' }}>
              <Phone size={14} /> {contact.phone}
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{content.copyright}</p>
          <p>{content.madeBy}</p>
        </div>
      </div>
    </footer>
  );
}

// Note: navigationLogo is imported in the parent or passed down.
// I'll update this to be more robust.
