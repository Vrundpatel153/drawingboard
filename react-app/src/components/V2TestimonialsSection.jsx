import React, { useState } from 'react';
import { clientTestimonials } from '../data/clientTestimonials';
import './V2TestimonialsSection.css';

const FOUNDER_IDS = ['fahmi-rootly', 'sai-ghare', 'ashish-sharma', 'rajiv-sangoi'];

const VIDEO_TESTIMONIALS = [
  {
    id: 'rashika',
    name: 'Rashika Jain',
    role: 'CEO, Northbyte',
    posterUrl: 'https://res.cloudinary.com/vkrgr9y0/video/upload/so_0/VID-20260727-WA0001_d7jsfz.jpg',
    embedUrl: 'https://player.cloudinary.com/embed/?cloud_name=vkrgr9y0&public_id=VID-20260727-WA0001_d7jsfz&autoplay=1'
  },
  {
    id: 'jagriti',
    name: 'Jagriti Bansal',
    role: "Owner, Shiba's Bar & kitchen",
    posterUrl: 'https://res.cloudinary.com/vkrgr9y0/video/upload/so_0/VID-20260727-WA0000_anm7wf.jpg',
    embedUrl: 'https://player.cloudinary.com/embed/?cloud_name=vkrgr9y0&public_id=VID-20260727-WA0000_anm7wf&autoplay=1'
  },
  {
    id: 'priya',
    name: 'Priya Sharma',
    role: 'Founder, Lumen Fine Jewellery',
    posterUrl: 'https://res.cloudinary.com/vkrgr9y0/video/upload/so_0/VID-20260727-WA0003_kca11r.jpg',
    embedUrl: 'https://player.cloudinary.com/embed/?cloud_name=vkrgr9y0&public_id=VID-20260727-WA0003_kca11r&autoplay=1'
  },
  {
    id: 'sarah',
    name: 'Sarah Halder',
    role: 'Product Lead, Sonar Platform',
    posterUrl: 'https://res.cloudinary.com/vkrgr9y0/video/upload/so_0/VID-20260727-WA0002_xy7yox.jpg',
    embedUrl: 'https://player.cloudinary.com/embed/?cloud_name=vkrgr9y0&public_id=VID-20260727-WA0002_xy7yox&autoplay=1'
  }
];

export default function V2TestimonialsSection() {
  const [activeVideoId, setActiveVideoId] = useState(null);

  return (
    <section className="v2t-section" aria-label="Client stories and testimonials">
      <div className="v2t-wrap">
        <div className="v2t-eyebrow">OUR CLIENTS / SOCIAL PROOF</div>
        <h2 className="v2t-title">
          Real results.
          <br />
          Real client stories.
        </h2>

        <div className="v2t-subhead">REAL FOUNDER STORIES &amp; TESTIMONIALS</div>
        <div className="v2t-track">
          {FOUNDER_IDS.map((id) => {
            const t = clientTestimonials.find((item) => item.id === id);
            if (!t) return null;
            return (
              <article key={t.id} className="v2t-founder-card">
                <img
                  src={t.image}
                  alt={`${t.name} — ${t.role}`}
                  className="v2t-founder-img"
                  loading="lazy"
                />
                <div className="v2t-founder-top">
                  <div className="v2t-founder-name">{t.name}</div>
                  <div className="v2t-founder-role">{t.role}</div>
                </div>
                <div className="v2t-founder-quote-box">
                  <div className="v2t-founder-stars" aria-label="5 out of 5 stars">★★★★★</div>
                  <p className="v2t-founder-quote">“{t.quote}”</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="v2t-subhead" style={{ marginTop: 28 }}>CLIENT VIDEO TESTIMONIALS</div>
        <div className="v2t-track">
          {VIDEO_TESTIMONIALS.map((vid) => {
            const isPlaying = activeVideoId === vid.id;
            return (
              <div key={vid.id} className="v2t-video-card">
                {isPlaying ? (
                  <iframe
                    src={vid.embedUrl}
                    title={`${vid.name} testimonial video`}
                    allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="v2t-video-iframe"
                  />
                ) : (
                  <>
                    <img
                      src={vid.posterUrl}
                      alt={`${vid.name} — ${vid.role}`}
                      className="v2t-video-poster"
                      loading="lazy"
                    />
                    <button
                      type="button"
                      className="v2t-video-play"
                      aria-label={`Play video testimonial from ${vid.name}`}
                      onClick={() => setActiveVideoId(vid.id)}
                    >
                      <span className="v2t-video-triangle" aria-hidden="true">▶</span>
                    </button>
                    <div className="v2t-video-foot">
                      <div className="v2t-video-name">{vid.name}</div>
                      <div className="v2t-video-role">{vid.role}</div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
