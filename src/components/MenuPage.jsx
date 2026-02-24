import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './MenuPage.css';

const MenuPage = () => {
  const startDate = new Date('2024-04-18');
  const today = new Date();
  const daysTogether = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
  
  return (
    <div className="menu-page">
      {/* Grainient Background */}
      <div className="grainient-background"></div>
      
      {/* Floating hearts background */}
      <div className="menu-hearts-container">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="menu-heart" style={{ 
            left: `${Math.random() * 100}%`, 
            animationDelay: `${Math.random() * 5}s`, 
            animationDuration: `${6 + Math.random() * 6}s`,
            fontSize: `${40 + Math.random() * 40}px`
          }}>
            ❤️
          </div>
        ))}
      </div>

      <div className="menu-container">
        {/* Counter Section */}
        <div className="counter-section">
          <h2 className="counter-label">Days Together</h2>
          <CountUpAnimation value={daysTogether} />
          <p className="counter-subtitle">Since April 18, 2024 💕</p>
        </div>

        {/* Infinite Menu */}
        <InfiniteMenu />
      </div>
    </div>
  );
};

// Count Up Animation Component
const CountUpAnimation = ({ value }) => {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true, margin: "0px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [motionValue, isInView, value]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      setDisplayValue(Math.floor(latest));
    });
  }, [springValue]);

  return (
    <div ref={ref} className="count-up-container">
      <motion.span className="count-up-number">
        {displayValue}
      </motion.span>
    </div>
  );
};

// Infinite Menu Component
const InfiniteMenu = () => {
  const navigate = useNavigate();
  
  const menuItems = [
    { icon: '📸', title: 'Our Memories', description: 'Moments with pookie', path: '/gallery' },
    { icon: '💌', title: 'Love Letters', description: 'My heart confessions', path: '/letters' },
    { icon: '🎵', title: 'Our Songs', description: 'Listen to our playlist', path: '/songs' },
    { icon: '🎁', title: 'Surprises', description: 'Special treats for you', path: '/surprises' },
    { icon: '❤️', title: 'Love Story', description: 'Our journey together', path: '/story' },
    { icon: '🌟', title: 'Dreams', description: 'Our future plans', path: '/dreams' },
  ];

  return (
    <div className="infinite-menu-wrapper">
      <div className="infinite-menu">
        <motion.div
          className="menu-track"
          animate={{
            x: [0, -310 * menuItems.length],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
        >
          {[...menuItems, ...menuItems].map((item, index) => (
            <motion.div 
              key={index} 
              className="menu-card"
              onClick={() => navigate(item.path)}
              whileHover={{ scale: 1.05, y: -15 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="menu-card-icon">{item.icon}</div>
              <h3 className="menu-card-title">{item.title}</h3>
              <p className="menu-card-description">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default MenuPage;
