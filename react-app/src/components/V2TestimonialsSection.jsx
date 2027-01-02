import React, { useRef, useState } from 'react';
import { clientTestimonials } from '../data/clientTestimonials';
import { optImg, optVideo } from '../utils/optimizeMedia';
import './V2TestimonialsSection.css';

const FOUNDER_IDS = [
  'fahmi-rootly',
  'sai-ghare',
  'ashish-sharma',
  'rajiv-sangoi',
  'komal-makwana',
  'chaitanya-kuchinad',
  'shweta-goyal'
];

const VIDEO_TESTIMONIALS = [
  {
    id: 'rashika',
    name: 'Rashika Jain',
    role: 'CEO, Northbyte',
    posterUrl: optImg('https://res.cloudinary.com/vkrgr9y0/video/upload/so_0/VID-20260727-WA0001_d7jsfz.jpg', 400),
    videoUrl: optVideo('https://res.cloudinary.com/vkrgr9y0/video/upload/VID-20260727-WA0001_d7jsfz.mp4', 720),
    videoScale: 1.16,
    videoPos: 'center 42%'
  },
  {
    id: 'jagriti',
    name: 'Jagriti Bansal',
    role: "Owner, Shiba's Bar & kitchen",
    posterUrl: optImg('https://res.cloudinary.com/vkrgr9y0/video/upload/so_0/VID-20260727-WA0000_anm7wf.jpg', 400),
    videoUrl: optVideo('https://res.cloudinary.com/vkrgr9y0/video/upload/VID-20260727-WA0000_anm7wf.mp4', 720),
    videoScale: 1,
    videoPos: 'center 22%'
  },
  {
    id: 'priya',
    name: 'Priya Sharma',
    role: 'Founder, Lumen Fine Jewellery',
    posterUrl: optImg('https://res.cloudinary.com/vkrgr9y0/video/upload/so_0/VID-20260727-WA0003_kca11r.jpg', 400),
    videoUrl: optVideo('https://res.cloudinary.com/vkrgr9y0/video/upload/VID-20260727-WA0003_kca11r.mp4', 720),
    videoScale: 1,
    videoPos: 'center 22%'
  },
  {
    id: 'sarah',
    name: 'Sarah Halder',
    role: 'Product Lead, Sonar Platform',
    posterUrl: optImg('https://res.cloudinary.com/vkrgr9y0/video/upload/so_0/VID-20260727-WA0002_xy7yox.jpg', 400),
    videoUrl: optVideo('https://res.cloudinary.com/vkrgr9y0/video/upload/VID-20260727-WA0002_xy7yox.mp4', 720),
    videoScale: 1,
    videoPos: 'center 22%'
  }
];

export default function V2TestimonialsSection() {
  const [activeVideoId, setActiveVideoId] = useState(null);
  const founderTrackRef = useRef(null);

  return (
    <section className="v2t-section" aria-label="Client stories and testimonials">
      <div className="v2t-wrap">
        <div className="v2t-eyebrow">OUR CLIENTS / SOCIAL PROOF</div>
        <h2 className="v2t-title">
          Real results.
          <br />
          Real client stories.
        </h2>

        <div className="v2t-subhead-row">
          <div className="v2t-subhead">REAL FOUNDER STORIES &amp; TESTIMONIALS</div>
          <div className="v2t-nav-group" aria-label="Scroll founder stories">
            <button
              type="button"
              className="v2t-nav-btn"
              aria-label="Previous founder stories"
              onClick={() => founderTrackRef.current?.scrollBy({ left: -290, behavior: 'smooth' })}
            >
              ←
            </button>
            <button
              type="button"
              className="v2t-nav-btn"
              aria-label="Next founder stories"
              onClick={() => founderTrackRef.current?.scrollBy({ left: 290, behavior: 'smooth' })}
            >
              →
            </button>
          </div>
        </div>
        <div className="v2t-track v2t-founder-track" ref={founderTrackRef}>
          {FOUNDER_IDS.map((id) => {
            const t = clientTestimonials.find((item) => item.id === id);
            if (!t) return null;
            return (
              <article key={t.id} className="v2t-founder-card">
                <img
                  src={t.image}
                  alt={`${t.name} — ${t.role}`}
                  className="v2t-founder-img"
                  width="300"
                  height="360"
                  loading="lazy"
                  decoding="async"
                  style={{
                    objectPosition: t.imgPosition || 'center 25%',
                    transform: t.imgScale && t.imgScale !== 1 ? `scale(${t.imgScale})` : undefined,
                    transformOrigin: 'center 28%'
                  }}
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
            const mediaStyle = {
              objectPosition: vid.videoPos || 'center 25%',
              ...(vid.videoScale && vid.videoScale !== 1
                ? { transform: `scale(${vid.videoScale})`, transformOrigin: 'center 42%' }
                : {})
            };
            return (
              <div key={vid.id} className="v2t-video-card">
                {isPlaying ? (
                  <>
                    <video
                      src={vid.videoUrl}
                      poster={vid.posterUrl}
                      autoPlay
                      playsInline
                      className="v2t-video-player"
                      style={mediaStyle}
                      onClick={() => setActiveVideoId(null)}
                      onEnded={() => setActiveVideoId(null)}
                    />
                    <button
                      type="button"
                      className="v2t-video-close"
                      aria-label={`Pause video testimonial from ${vid.name}`}
                      onClick={() => setActiveVideoId(null)}
                    >
                      ❚❚
                    </button>
                  </>
                ) : (
                  <>
                    <img
                      src={vid.posterUrl}
                      alt={`${vid.name} — ${vid.role}`}
                      className="v2t-video-poster"
                      width="300"
                      height="360"
                      loading="lazy"
                      decoding="async"
                      style={mediaStyle}
                    />
                    <button
                      type="button"
                      className="v2t-video-play"
                      aria-label={`Play video testimonial from ${vid.name}`}
                      onClick={() => setActiveVideoId(vid.id)}
                    >
                      <span className="v2t-video-triangle" aria-hidden="true">▶</span>
                    </button>
                  </>
                )}
                <div className="v2t-video-foot">
                  <div className="v2t-video-name">{vid.name}</div>
                  <div className="v2t-video-role">{vid.role}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
