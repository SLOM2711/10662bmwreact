// ============================================================
// BMW INDIA WEBSITE CLONE — REACT VERSION
// Reference: https://modbmwclone.vercel.app/
// ============================================================

import { useState, useEffect, useRef, useCallback } from "react";

// ─── ALL CSS (ported 1:1 from style.css) ───────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Helvetica+Neue:wght@300;400;500;600;700&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; }

  body {
    font-family: 'BMW Helvetica', 'Helvetica Neue', Arial, sans-serif;
    color: #262626;
    line-height: 1.6;
    overflow-x: hidden;
    animation: fadeInPage 0.5s ease;
  }

  @keyframes fadeInPage { from { opacity: 0; } to { opacity: 1; } }

  ::selection { background: #16a085; color: #fff; }

  /* ── HEADER ── */
  .header {
    background: linear-gradient(135deg, #0f2557 0%, #1a4d8f 100%);
    padding: 0;
    position: sticky;
    top: 0;
    z-index: 1000;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    backdrop-filter: blur(10px);
    transition: all 0.3s ease;
  }
  .header.scrolled {
    padding: 5px 0;
    box-shadow: 0 6px 30px rgba(0,0,0,0.25);
  }
  .header-container {
    max-width: 1920px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 30px;
    transition: padding 0.3s ease;
  }
  .logo {
    width: 60px; height: 60px;
    background: linear-gradient(135deg, #f39c12 0%, #e67e22 100%);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; font-weight: bold; color: #fff;
    letter-spacing: 2px;
    transition: transform 0.3s ease;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(243,156,18,0.3);
    user-select: none;
  }
  .logo:hover { transform: rotate(360deg) scale(1.1); }

  .nav-menu { display: flex; gap: 35px; list-style: none; align-items: center; }
  .nav-menu li a {
    color: #fff; text-decoration: none; font-size: 14px; font-weight: 500;
    transition: color 0.3s; text-transform: uppercase; letter-spacing: 0.5px;
    position: relative; padding-bottom: 5px;
  }
  .nav-menu li a::after {
    content: ''; position: absolute; width: 0; height: 2px;
    bottom: 0; left: 0; background-color: #f39c12; transition: width 0.3s ease;
  }
  .nav-menu li a:hover::after { width: 100%; }
  .nav-menu li a:hover { color: #f39c12; }

  .header-icons { display: flex; gap: 20px; align-items: center; }
  .search-icon, .user-icon, .menu-icon {
    width: 40px; height: 40px;
    background: rgba(255,255,255,0.2); border-radius: 8px;
    cursor: pointer; transition: all 0.3s;
    display: flex; align-items: center; justify-content: center;
    color: #fff; font-weight: bold; font-size: 20px;
    border: none;
  }
  .search-icon:hover, .user-icon:hover, .menu-icon:hover {
    background: rgba(255,255,255,0.4); transform: translateY(-3px);
  }

  /* ── MOBILE MENU ── */
  .mobile-menu {
    position: fixed; top: 0; right: -100%;
    width: 300px; height: 100vh;
    background: linear-gradient(135deg, #0f2557 0%, #1a4d8f 100%);
    z-index: 2000; transition: right 0.3s ease;
    padding: 60px 30px;
  }
  .mobile-menu.active { right: 0; }
  .mobile-menu-close {
    position: absolute; top: 20px; right: 20px;
    font-size: 40px; color: #fff; cursor: pointer;
    background: none; border: none; line-height: 1;
  }
  .mobile-menu ul { list-style: none; }
  .mobile-menu ul li { margin-bottom: 25px; }
  .mobile-menu ul li a {
    color: #fff; text-decoration: none; font-size: 18px;
    font-weight: 500; text-transform: uppercase; transition: color 0.3s;
  }
  .mobile-menu ul li a:hover { color: #f39c12; }

  /* ── HERO ── */
  .hero-banner {
    position: relative; width: 100%; height: 90vh;
    background: linear-gradient(135deg, #2c1654 0%, #5e2c7e 100%);
    display: flex; align-items: center; justify-content: center; overflow: hidden;
  }
  .hero-image {
    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
    background: url('https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1920&h=1080&fit=crop&q=80') center/cover;
    z-index: 1; transition: transform 0.5s ease;
  }
  .hero-banner::before {
    content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%;
    background: linear-gradient(135deg, rgba(44,22,84,0.7) 0%, rgba(94,44,126,0.7) 100%);
    z-index: 1; animation: pulse 8s ease-in-out infinite;
  }
  @keyframes pulse { 0%,100% { opacity: 0.7; } 50% { opacity: 0.5; } }

  .hero-content {
    position: relative; z-index: 2;
    text-align: center; color: #fff; padding: 0 20px;
    animation: fadeInUp 1s ease;
    transition: transform 0.1s ease;
  }
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

  .hero-content .subtitle {
    font-size: 16px; letter-spacing: 3px; font-weight: 300;
    margin-bottom: 15px; text-transform: uppercase;
    animation: fadeIn 1s ease 0.2s both;
  }
  .hero-content h1 {
    font-size: 72px; font-weight: 700; margin-bottom: 10px;
    letter-spacing: 2px; animation: fadeInUp 1s ease 0.4s both;
    text-shadow: 2px 2px 10px rgba(0,0,0,0.5);
  }
  .hero-content .tagline {
    font-size: 32px; font-weight: 300; margin-bottom: 40px;
    letter-spacing: 1px; animation: fadeInUp 1s ease 0.6s both;
  }
  .hero-button {
    display: inline-block; padding: 18px 50px;
    background: transparent; color: #fff;
    border: 2px solid #f39c12; text-decoration: none;
    font-size: 16px; font-weight: 600; transition: all 0.3s;
    text-transform: uppercase; letter-spacing: 1px;
    position: relative; overflow: hidden;
    animation: fadeInUp 1s ease 0.8s both; border-radius: 5px;
    cursor: pointer;
  }
  .hero-button::before {
    content: ''; position: absolute; top: 0; left: -100%;
    width: 100%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(243,156,18,0.4), transparent);
    transition: left 0.5s ease;
  }
  .hero-button:hover::before { left: 100%; }
  .hero-button:hover {
    background: #f39c12; color: #1c1c1c;
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(243,156,18,0.4);
  }
  .scroll-indicator {
    position: absolute; bottom: 30px; left: 50%;
    transform: translateX(-50%); z-index: 2;
    animation: bounce 2s infinite; font-size: 32px; color: #fff;
  }
  @keyframes bounce {
    0%,20%,50%,80%,100% { transform: translateX(-50%) translateY(0); }
    40% { transform: translateX(-50%) translateY(-10px); }
    60% { transform: translateX(-50%) translateY(-5px); }
  }

  /* ── FIND SECTION ── */
  .find-section {
    max-width: 600px; margin: 80px auto;
    padding: 40px 20px; text-align: center;
  }
  .find-section h2 {
    font-size: 48px; font-weight: 300; margin-bottom: 60px;
    color: #262626; position: relative; display: inline-block;
  }
  .find-section h2::after {
    content: ''; position: absolute; bottom: -10px; left: 50%;
    transform: translateX(-50%); width: 80px; height: 4px;
    background: linear-gradient(90deg, #16a085, #1abc9c); border-radius: 2px;
  }
  .action-cards { display: flex; flex-direction: column; gap: 50px; }
  .action-card {
    display: flex; flex-direction: column; align-items: center;
    opacity: 0; animation: slideInUp 0.6s ease forwards;
    transition: transform 0.3s ease;
  }
  .action-card:nth-child(1) { animation-delay: 0.1s; }
  .action-card:nth-child(2) { animation-delay: 0.2s; }
  .action-card:nth-child(3) { animation-delay: 0.3s; }
  @keyframes slideInUp {
    from { opacity: 0; transform: translateY(50px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .action-card:hover { transform: scale(1.05); }
  .action-icon {
    width: 100px; height: 100px;
    background: linear-gradient(135deg, #16a085 0%, #1abc9c 100%);
    margin-bottom: 25px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 48px; transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(22,160,133,0.3);
  }
  .action-card:hover .action-icon {
    transform: rotateY(360deg) scale(1.1);
    box-shadow: 0 15px 40px rgba(22,160,133,0.5);
  }
  .action-card h3 {
    font-size: 28px; font-weight: 300; margin-bottom: 25px;
    color: #262626; transition: color 0.3s ease;
  }
  .action-card:hover h3 { color: #16a085; }
  .action-button {
    display: inline-block; padding: 15px 60px;
    border: 2px solid #16a085; background: transparent;
    color: #16a085; font-size: 16px; font-weight: 600;
    text-decoration: none; cursor: pointer; transition: all 0.3s;
    text-transform: uppercase; letter-spacing: 1px;
    position: relative; overflow: hidden; border-radius: 5px;
  }
  .action-button::after {
    content: ''; position: absolute; top: 50%; left: 50%;
    width: 0; height: 0; border-radius: 50%;
    background: rgba(22,160,133,0.3);
    transform: translate(-50%, -50%);
    transition: width 0.6s, height 0.6s;
  }
  .action-button:hover::after { width: 300px; height: 300px; }
  .action-button:hover {
    background: #16a085; color: #fff;
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(22,160,133,0.3);
  }

  /* Ripple span */
  .ripple {
    position: absolute; border-radius: 50%;
    background: rgba(255,255,255,0.4);
    transform: scale(0);
    animation: ripple-anim 0.6s linear;
    pointer-events: none;
  }
  @keyframes ripple-anim { to { transform: scale(4); opacity: 0; } }

  /* ── BANNER SECTIONS ── */
  .banner-section { width: 100%; padding: 80px 20px; background: #fef5e7; }
  .banner-container {
    max-width: 1400px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 40px; align-items: center;
  }
  .banner-image {
    width: 100%; height: 500px; border-radius: 15px; overflow: hidden;
    position: relative; box-shadow: 0 10px 40px rgba(0,0,0,0.15);
    transition: transform 0.3s ease;
    background-size: cover; background-position: center;
  }
  .banner-image:hover { transform: scale(1.02); box-shadow: 0 15px 50px rgba(0,0,0,0.25); }
  .banner-content { padding: 40px; }
  .banner-content .subtitle {
    font-size: 14px; letter-spacing: 2px; font-weight: 600;
    margin-bottom: 20px; text-transform: uppercase; color: #666;
  }
  .banner-content h2 {
    font-size: 52px; font-weight: 700; margin-bottom: 15px;
    color: #262626; line-height: 1.2;
  }
  .banner-content .tagline {
    font-size: 24px; font-weight: 300; margin-bottom: 35px; color: #262626;
  }
  .banner-content p {
    font-size: 18px; color: #666; margin-bottom: 30px;
  }
  .banner-button {
    display: inline-block; padding: 16px 45px;
    background: linear-gradient(135deg, #d35400 0%, #e67e22 100%);
    color: #fff; text-decoration: none; font-size: 14px; font-weight: 600;
    transition: all 0.3s; text-transform: uppercase; letter-spacing: 1px;
    border-radius: 5px; box-shadow: 0 5px 15px rgba(211,84,0,0.3);
    position: relative; overflow: hidden; border: none; cursor: pointer;
  }
  .banner-button::before {
    content: ''; position: absolute; top: 0; left: -100%;
    width: 100%; height: 100%;
    background: linear-gradient(135deg, #e67e22 0%, #f39c12 100%);
    transition: left 0.3s ease; z-index: -1;
  }
  .banner-button:hover::before { left: 0; }
  .banner-button:hover { transform: translateY(-3px); box-shadow: 0 10px 25px rgba(211,84,0,0.4); }

  /* animate-in for IntersectionObserver equivalent */
  .banner-section { opacity: 0; transform: translateY(30px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .banner-section.animate-in { opacity: 1; transform: translateY(0); }
  .offers-section { opacity: 0; transform: translateY(30px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .offers-section.animate-in { opacity: 1; transform: translateY(0); }

  /* ── OFFERS ── */
  .offers-section { max-width: 1200px; margin: 80px auto; padding: 0 20px; }
  .offers-card {
    background: #fff; border-radius: 20px; overflow: hidden;
    box-shadow: 0 10px 40px rgba(0,0,0,0.1); transition: all 0.3s ease;
  }
  .offers-card:hover { transform: translateY(-10px); box-shadow: 0 20px 60px rgba(0,0,0,0.2); }
  .offers-image {
    width: 100%; height: 400px;
    background: url('https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=1200&h=400&fit=crop&q=80') center/cover;
    transition: transform 0.5s ease;
  }
  .offers-card:hover .offers-image { transform: scale(1.05); }
  .offers-content { padding: 40px; }
  .offers-content h2 { font-size: 42px; font-weight: 300; margin-bottom: 20px; color: #262626; }
  .offers-content p { font-size: 18px; line-height: 1.8; color: #666; margin-bottom: 30px; }
  .offers-link {
    display: inline-flex; align-items: center; gap: 10px;
    color: #d35400; text-decoration: none; font-size: 16px; font-weight: 600;
    transition: all 0.3s;
  }
  .offers-link:hover { gap: 20px; color: #e67e22; }
  .offers-link::after { content: '→'; font-size: 20px; transition: transform 0.3s ease; }
  .offers-link:hover::after { transform: translateX(5px); }

  /* ── NEWSLETTER ── */
  .newsletter-section {
    max-width: 1200px; margin: 60px auto; padding: 50px;
    background: linear-gradient(135deg, #e8f8f5 0%, #d1f2eb 100%);
    border-radius: 20px; box-shadow: 0 10px 40px rgba(22,160,133,0.15);
  }
  .newsletter-content { display: flex; align-items: center; gap: 30px; flex-wrap: wrap; }
  .bmw-icon {
    width: 60px; height: 60px;
    background: linear-gradient(135deg, #f39c12 0%, #e67e22 100%);
    border-radius: 50%; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    font-weight: bold; color: #fff; font-size: 12px; letter-spacing: 1px;
    animation: rotate 10s linear infinite;
  }
  @keyframes rotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  .newsletter-text { flex-grow: 1; font-size: 18px; color: #262626; font-weight: 400; }
  .signup-button {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 14px 35px;
    background: linear-gradient(135deg, #16a085 0%, #1abc9c 100%);
    color: #fff; text-decoration: none; font-size: 16px; font-weight: 600;
    transition: all 0.3s; border-radius: 30px;
    box-shadow: 0 5px 15px rgba(22,160,133,0.3);
    border: none; cursor: pointer;
  }
  .signup-button:hover {
    background: linear-gradient(135deg, #1abc9c 0%, #2ecc71 100%);
    transform: translateY(-3px); box-shadow: 0 10px 25px rgba(22,160,133,0.4);
  }
  .signup-button::after { content: '→'; font-size: 20px; transition: transform 0.3s ease; }
  .signup-button:hover::after { transform: translateX(5px); }

  /* ── ACCORDION ── */
  .accordion-section { max-width: 1200px; margin: 80px auto; padding: 0 20px; }
  .accordion-item {
    border-bottom: 1px solid #e0e0e0; padding: 30px 20px;
    display: flex; justify-content: space-between; align-items: center;
    cursor: pointer; transition: all 0.3s; border-radius: 10px; margin-bottom: 5px;
  }
  .accordion-item:hover {
    background: linear-gradient(90deg, #fafafa 0%, #f5f5f5 100%);
    padding-left: 30px; box-shadow: 0 5px 15px rgba(0,0,0,0.05);
  }
  .accordion-item h3 {
    font-size: 24px; font-weight: 400; color: #262626; transition: color 0.3s ease;
  }
  .accordion-item:hover h3 { color: #16a085; }
  .accordion-icon {
    font-size: 32px; color: #262626; transition: all 0.3s; display: inline-block;
  }
  .accordion-item:hover .accordion-icon { transform: translateX(10px) rotate(90deg); color: #16a085; }
  .accordion-item.active .accordion-icon { transform: translateX(10px) rotate(90deg); color: #16a085; }
  .accordion-item.active h3 { color: #16a085; }

  /* ── SOCIAL ── */
  .social-section { display: flex; justify-content: center; gap: 40px; padding: 60px 20px; background: #fff; }
  .social-icon {
    width: 60px; height: 60px;
    background: linear-gradient(135deg, #e74c3c 0%, #f39c12 100%);
    border-radius: 50%; display: flex; align-items: center; justify-content: center;
    color: white; font-weight: bold; font-size: 18px; cursor: pointer;
    transition: all 0.3s; box-shadow: 0 5px 15px rgba(231,76,60,0.3);
    border: none;
  }
  .social-icon:hover { transform: translateY(-10px) scale(1.1); box-shadow: 0 15px 30px rgba(231,76,60,0.5); }

  /* ── FOOTER ── */
  .footer { background: linear-gradient(135deg, #f4ecf7 0%, #e8daef 100%); padding: 60px 20px 40px; }
  .footer-container {
    max-width: 1400px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 40px; margin-bottom: 50px;
  }
  .footer-column h4 {
    font-size: 18px; font-weight: 700; margin-bottom: 20px;
    color: #262626; position: relative; padding-bottom: 10px;
  }
  .footer-column h4::after {
    content: ''; position: absolute; bottom: 0; left: 0;
    width: 50px; height: 3px;
    background: linear-gradient(90deg, #8e44ad, #9b59b6); border-radius: 2px;
  }
  .footer-column ul { list-style: none; }
  .footer-column ul li { margin-bottom: 12px; }
  .footer-column ul li a {
    color: #666; text-decoration: none; font-size: 14px;
    transition: all 0.3s; display: inline-block;
  }
  .footer-column ul li a:hover { color: #8e44ad; transform: translateX(5px); }
  .footer-bottom { max-width: 1400px; margin: 0 auto; padding-top: 30px; border-top: 2px solid #ddd; text-align: center; }
  .footer-bottom p { color: #999; font-size: 14px; margin-bottom: 20px; }
  .footer-links { display: flex; justify-content: center; flex-wrap: wrap; gap: 30px; }
  .footer-links a { color: #666; text-decoration: none; font-size: 14px; transition: color 0.3s ease; }
  .footer-links a:hover { color: #8e44ad; }

  /* ── FLOATING BUTTONS ── */
  .call-button {
    position: fixed; bottom: 40px; right: 40px;
    width: 70px; height: 70px;
    background: linear-gradient(135deg, #16a085 0%, #1abc9c 100%);
    border-radius: 50%; box-shadow: 0 6px 20px rgba(22,160,133,0.4);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; z-index: 999; transition: all 0.3s;
    animation: pulse-ring 2s infinite; border: none; font-size: 32px;
  }
  @keyframes pulse-ring {
    0%   { box-shadow: 0 0 0 0 rgba(22,160,133,0.7); }
    70%  { box-shadow: 0 0 0 20px rgba(22,160,133,0); }
    100% { box-shadow: 0 0 0 0 rgba(22,160,133,0); }
  }
  .call-button:hover { transform: scale(1.15) rotate(10deg); box-shadow: 0 10px 30px rgba(22,160,133,0.6); }

  .back-to-top {
    position: fixed; bottom: 40px; right: 130px;
    width: 50px; height: 50px;
    background: linear-gradient(135deg, #8e44ad 0%, #9b59b6 100%);
    border-radius: 50%; display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 24px; font-weight: bold; cursor: pointer;
    opacity: 0; visibility: hidden; transition: all 0.3s;
    box-shadow: 0 5px 15px rgba(142,68,173,0.4); z-index: 998; border: none;
  }
  .back-to-top.visible { opacity: 1; visibility: visible; }
  .back-to-top:hover { transform: translateY(-5px); box-shadow: 0 10px 25px rgba(142,68,173,0.6); }

  /* ── FOCUS ACCESSIBILITY ── */
  a:focus, button:focus { outline: 3px solid #f39c12; outline-offset: 2px; }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .nav-menu { display: none; }
    .hero-content h1 { font-size: 48px; }
    .banner-container { grid-template-columns: 1fr; }
    .banner-image { order: -1; height: 400px; }
    .footer-container { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 768px) {
    .hero-content h1 { font-size: 36px; }
    .hero-content .tagline { font-size: 20px; }
    .find-section h2 { font-size: 32px; }
    .banner-content h2 { font-size: 36px; }
    .banner-image { height: 300px; }
    .footer-container { grid-template-columns: 1fr; }
    .footer-links { flex-direction: column; gap: 15px; }
    .newsletter-content { justify-content: center; text-align: center; }
    .social-icon { width: 50px; height: 50px; font-size: 16px; }
    .call-button { width: 60px; height: 60px; bottom: 20px; right: 20px; }
    .back-to-top { width: 45px; height: 45px; bottom: 20px; right: 95px; font-size: 20px; }
    .offers-content { padding: 25px; }
    .offers-content h2 { font-size: 32px; }
    .newsletter-section { padding: 30px 20px; }
    .accordion-item h3 { font-size: 18px; }
  }
  @media (max-width: 480px) {
    .hero-content h1 { font-size: 28px; }
    .hero-content .tagline { font-size: 16px; }
    .find-section h2 { font-size: 24px; }
    .action-icon { width: 80px; height: 80px; font-size: 36px; }
    .action-card h3 { font-size: 22px; }
    .action-button { padding: 12px 40px; font-size: 14px; }
    .banner-content h2 { font-size: 28px; }
    .banner-content .tagline { font-size: 18px; }
  }
`;

// ─── DATA ────────────────────────────────────────────────────
const NAV_LINKS = ["All Models", "Electric", "Shop Online", "More BMW"];

const BANNER_IMAGES = {
  1: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=500&fit=crop&q=80",
  2: "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&h=500&fit=crop&q=80",
  3: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=500&fit=crop&q=80",
  4: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&h=500&fit=crop&q=80",
};

const SOCIAL_LINKS = {
  facebook:  "https://www.facebook.com/bmwindia",
  instagram: "https://www.instagram.com/bmwindia_official/",
  youtube:   "https://www.youtube.com/user/bmwindia",
  linkedin:  "https://www.linkedin.com/company/bmw-india",
  twitter:   "https://twitter.com/bmwindia",
};

const FOOTER_COLUMNS = [
  { title: "Contact & Info", links: ["Customer support", "Online Genius (FAQ)", "Accident Support", "Request for Offer"] },
  { title: "Experience BMW",  links: ["About us", "BMW careers", "BMW.com", "BMW Group", "BMW Chennai Plant"] },
  { title: "Assistance & Services", links: ["Book a Service Appointment", "MY BMW App", "Connected Drive", "Warranties", "Remote Software Upgrades"] },
  { title: "Choose & Buy", links: ["Build your Own", "New Cars Search", "BMW Financial Services", "Finance & Leasing", "BMW Offers", "Book a Test Drive"] },
  { title: "Models", links: ["BMW X series", "BMW 7 series", "BMW 5 series", "BMW 3 series", "BMW 2 series", "BMW M series"] },
  { title: "BMW Electric Cars", links: ["BMW Electric Vehicles"] },
];

const ACCORDION_ITEMS = [
  "Contact & Info", "Experience BMW", "Assistance & Services",
  "Choose & Buy", "Models", "BMW Electric Cars",
];

// ─── RIPPLE HELPER ────────────────────────────────────────────
function addRipple(e) {
  const btn = e.currentTarget;
  const existing = btn.querySelector(".ripple");
  if (existing) existing.remove();
  const circle = document.createElement("span");
  const diameter = Math.max(btn.clientWidth, btn.clientHeight);
  const radius = diameter / 2;
  circle.style.cssText = `
    width:${diameter}px; height:${diameter}px;
    left:${e.clientX - btn.getBoundingClientRect().left - radius}px;
    top:${e.clientY - btn.getBoundingClientRect().top - radius}px;
    position:absolute;
  `;
  circle.classList.add("ripple");
  btn.appendChild(circle);
}

// ─── COMPONENTS ───────────────────────────────────────────────

/** 1. HEADER */
function Header({ scrolled, onMenuOpen }) {
  return (
    <header className={`header${scrolled ? " scrolled" : ""} `} id="header">
      <div className="header-container">
        <div className="logo">BMW</div>
        <ul className="nav-menu">
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase().replace(" ", "")}`}>{l}</a>
            </li>
          ))}
        </ul>
        <div className="header-icons">
          <div className="search-icon" title="Search" />
          <div className="user-icon" title="Account" />
          <div className="menu-icon" id="menuToggle" onClick={onMenuOpen} title="Menu" />
        </div>
      </div>
    </header>
  );
}

/** 2. MOBILE MENU */
function MobileMenu({ open, onClose }) {
  // Lock body scroll when open (matching original JS behavior)
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // ESC key closes menu
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape" && open) onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  return (
    <div
      className={`mobile-menu${open ? " active" : ""}`}
      id="mobileMenu"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <button className="mobile-menu-close" onClick={onClose}>×</button>
      <ul>
        {NAV_LINKS.map((l) => (
          <li key={l}>
            <a href={`#${l.toLowerCase().replace(" ", "")}`} onClick={onClose}>{l}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 3. HERO BANNER */
function HeroBanner() {
  const heroImageRef = useRef(null);
  const heroContentRef = useRef(null);

  // Parallax scroll effect on hero image
  useEffect(() => {
    const onScroll = () => {
      if (heroImageRef.current) {
        heroImageRef.current.style.transform = `translateY(${window.pageYOffset * 0.5}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mouse parallax for hero content
  const handleMouseMove = (e) => {
    if (!heroContentRef.current) return;
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    heroContentRef.current.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px)`;
  };
  const handleMouseLeave = () => {
    if (heroContentRef.current) heroContentRef.current.style.transform = "translate(0,0)";
  };

  return (
    <section className="hero-banner" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div className="hero-image" ref={heroImageRef} />
      <div className="hero-content" ref={heroContentRef}>
        <div className="subtitle">50 YEARS OF</div>
        <h1>COMFORTING</h1>
        <div className="tagline">THRILL SEEKERS.</div>
        <a href="#find" className="hero-button">Discover Now</a>
      </div>
      <div className="scroll-indicator">↓</div>
    </section>
  );
}

/** 4. FIND SECTION — action cards with ripple effect */
function FindSection() {
  return (
    <section className="find-section" id="find">
      <h2>Find your BMW.</h2>
      <div className="action-cards">
        <ActionCard icon="🚗" title="Find a new car."    cta="Search Now" />
        <ActionCard icon="🔍" title="Book a test drive." cta="Request a Test Drive" />
        <ActionCard icon="⚙️" title="Build your own."    cta="Configure & Price" />
      </div>
    </section>
  );
}

function ActionCard({ icon, title, cta }) {
  return (
    <div className="action-card">
      <div className="action-icon">{icon}</div>
      <h3>{title}</h3>
      <a
        href="#"
        className="action-button"
        onClick={(e) => { e.preventDefault(); addRipple(e); }}
      >
        {cta}
      </a>
    </div>
  );
}

/** 5. BANNER SECTIONS — with IntersectionObserver animate-in */
function BannerSection({ imgNum, bgColor, reversed, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("animate-in"); },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      className="banner-section"
      ref={ref}
      style={bgColor ? { background: bgColor } : {}}
      id={imgNum === 1 ? "models" : imgNum === 4 ? "electric" : undefined}
    >
      <div className="banner-container">
        {reversed ? (
          <>
            {children}
            <div
              className="banner-image"
              style={{ backgroundImage: `url(${BANNER_IMAGES[imgNum]})` }}
            />
          </>
        ) : (
          <>
            <div
              className="banner-image"
              style={{ backgroundImage: `url(${BANNER_IMAGES[imgNum]})` }}
            />
            {children}
          </>
        )}
      </div>
    </section>
  );
}

/** 6. OFFERS SECTION */
function OffersSection() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("animate-in"); },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="offers-section" ref={ref}>
      <div className="offers-card">
        <div className="offers-image" />
        <div className="offers-content">
          <h2>BMW Special Offers.</h2>
          <p>Monthly EMI starting from Rs.32,222*/Month. Check Out similar BMW finance offers available across the BMW range.</p>
          <a href="#" className="offers-link">View Offers</a>
        </div>
      </div>
    </section>
  );
}

/** 7. NEWSLETTER — prompt-based signup matching original JS */
function NewsletterSection() {
  const handleSignup = (e) => {
    e.preventDefault();
    const email = window.prompt("Enter your email address to subscribe to BMW India newsletter:");
    if (email && email.includes("@")) {
      window.alert("Thank you for subscribing! You will receive updates from BMW India at " + email);
    } else if (email !== null) {
      window.alert("Please enter a valid email address.");
    }
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-content">
        <div className="bmw-icon">BMW</div>
        <div className="newsletter-text">Stay up to date with the latest news from BMW</div>
        <button className="signup-button" onClick={handleSignup}>Sign up</button>
      </div>
    </section>
  );
}

/** 8. ACCORDION SECTION */
function AccordionSection() {
  const [activeItems, setActiveItems] = useState(new Set());

  const toggle = (item) => {
    setActiveItems((prev) => {
      const next = new Set(prev);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      return next;
    });
  };

  return (
    <section className="accordion-section" id="more">
      {ACCORDION_ITEMS.map((item) => (
        <div
          key={item}
          className={`accordion-item${activeItems.has(item) ? " active" : ""}`}
          onClick={() => toggle(item)}
        >
          <h3>{item}</h3>
          <span
            className="accordion-icon"
            style={
              activeItems.has(item)
                ? { transform: "translateX(10px) rotate(90deg)", color: "#16a085" }
                : {}
            }
          >
            ›
          </span>
        </div>
      ))}
    </section>
  );
}

/** 9. SOCIAL SECTION */
function SocialSection() {
  const socials = [
    { label: "f",  key: "facebook" },
    { label: "ig", key: "instagram" },
    { label: "yt", key: "youtube" },
    { label: "in", key: "linkedin" },
    { label: "𝕏",  key: "twitter" },
  ];

  return (
    <section className="social-section">
      {socials.map(({ label, key }) => (
        <button
          key={key}
          className="social-icon"
          data-social={key}
          onClick={() => window.open(SOCIAL_LINKS[key], "_blank")}
          title={key}
        >
          {label}
        </button>
      ))}
    </section>
  );
}

/** 10. FOOTER */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {FOOTER_COLUMNS.map((col) => (
          <div className="footer-column" key={col.title}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <p>Copyright © BMW AG 2025</p>
        <div className="footer-links">
          <a href="#">Legal Disclaimer/Imprint</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Cookie Policy</a>
          <a href="#">Contact Us</a>
        </div>
      </div>
    </footer>
  );
}

// ─── ROOT APP ──────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);

  // Scroll: header shrink + back-to-top visibility
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowBackTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Arrow key navigation (matching original JS)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowUp"   && window.scrollY > 0) window.scrollBy({ top: -100, behavior: "smooth" });
      if (e.key === "ArrowDown")                        window.scrollBy({ top:  100, behavior: "smooth" });
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Console welcome message (matching original)
  useEffect(() => {
    console.log("%c🚗 BMW India Website Clone", "color:#1a4d8f;font-size:24px;font-weight:bold;");
    console.log("%cBuilt with React (converted from HTML, CSS & JavaScript)", "color:#16a085;font-size:14px;");
    console.log("%c© 2025 - Educational Purpose Only", "color:#666;font-size:12px;");
  }, []);

  return (
    <>
      <style>{STYLES}</style>

      <Header scrolled={scrolled} onMenuOpen={() => setMobileOpen(true)} />
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />

      <HeroBanner />
      <FindSection />

      {/* Banner 1 — 2 Series */}
      <BannerSection imgNum={1}>
        <div className="banner-content">
          <div className="subtitle">THE NEW</div>
          <h2>2 Series</h2>
          <div className="tagline">LEAVE BORING BEHIND.</div>
          <a href="#" className="banner-button">Skip Boring</a>
        </div>
      </BannerSection>

      {/* Banner 2 — 7 Range (white bg, reversed) */}
      <BannerSection imgNum={2} bgColor="#fff" reversed>
        <div className="banner-content">
          <div className="subtitle">LUXURY. FAST. FORWARD.</div>
          <h2>THE BMW 7 RANGE.</h2>
          <a href="#" className="banner-button">Discover Now</a>
        </div>
      </BannerSection>

      {/* Banner 3 — X3 */}
      <BannerSection imgNum={3}>
        <div className="banner-content">
          <div className="subtitle">THE ALL-NEW</div>
          <h2>X3</h2>
          <div className="tagline">MASTER EVERY MOMENT.</div>
          <a href="#" className="banner-button">Discover Now</a>
        </div>
      </BannerSection>

      {/* Banner 4 — iX1 (white bg, reversed) */}
      <BannerSection imgNum={4} bgColor="#fff" reversed>
        <div className="banner-content">
          <div className="subtitle">THE</div>
          <h2>iX1</h2>
          <div className="tagline">LONG WHEELBASE</div>
          <p>DOMINATE EVERYDAY. YOUR WAY.</p>
          <a href="#" className="banner-button">Discover Now</a>
        </div>
      </BannerSection>

      <OffersSection />
      <NewsletterSection />
      <AccordionSection />
      <SocialSection />
      <Footer />

      {/* Floating Call Button */}
      <button
        className="call-button"
        id="callButton"
        onClick={() => window.alert("Call us at: 1800-102-2269\n\nFor BMW India Customer Care")}
        title="Call BMW India"
      >
        📞
      </button>

      {/* Back to Top */}
      <div
        className={`back-to-top${showBackTop ? " visible" : ""}`}
        id="backToTop"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </div>
    </>
  );
}
