import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { menuItems } from "./data/menuItems";

function wrapIndex(index, length) {
  return (index + length) % length;
}

function getOffset(index, activeIndex, length) {
  let offset = index - activeIndex;

  if (offset > length / 2) offset -= length;
  if (offset < -length / 2) offset += length;

  return offset;
}

function MenuVisual({ item, offset }) {
  const isCurrent = offset === 0;

  return (
    <motion.div
      className={`menu-item menu-item--${isCurrent ? "current" : "peek"}`}
      animate={{
        x: offset * 248,
        scale: isCurrent ? 1 : 0.78,
        opacity: isCurrent ? 1 : 0.46,
        zIndex: isCurrent ? 3 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
        mass: 0.75,
      }}
      style={{
        left: "50%",
        top: "50%",
      }}
    >
      <div className="image-placeholder">
        <img src={item.image} alt="" draggable="false" />
      </div>
    </motion.div>
  );
}

export default function App() {
  const [activeIndex, setActiveIndex] = useState(2);
  const activeItem = menuItems[activeIndex];

  const changeItem = (direction) => {
    setActiveIndex((current) =>
      wrapIndex(current + direction, menuItems.length)
    );
  };

  const handleDragEnd = (_, info) => {
    const threshold = 70;
    const velocityThreshold = 500;

    if (info.offset.x < -threshold || info.velocity.x < -velocityThreshold) {
      changeItem(1);
    } else if (
      info.offset.x > threshold ||
      info.velocity.x > velocityThreshold
    ) {
      changeItem(-1);
    }
  };

  return (
    <main className="app">
      <section className="menu-shell">
        <header className="brand">
          <span className="brand-mark">Menu</span>
          <span className="brand-subtitle">signature selection</span>
        </header>

        <div
          className="carousel"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") changeItem(-1);
            if (event.key === "ArrowRight") changeItem(1);
          }}
          tabIndex={0}
          role="region"
          aria-label="Menu carousel"
        >
          <motion.div
            className="carousel-track"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={handleDragEnd}
          >
            {menuItems.map((item) => {
              const offset = getOffset(
                item.id - 1,
                activeIndex,
                menuItems.length
              );

              if (Math.abs(offset) > 1) return null;

              return (
                <MenuVisual
                  key={item.id}
                  item={item}
                  offset={offset}
                />
              );
            })}
          </motion.div>

          <div className="side-fade side-fade--left" />
          <div className="side-fade side-fade--right" />
        </div>

        <section className="detail-card" aria-live="polite">
          <div className="detail-topline">
            <span>{activeItem.category}</span>
            <span>{activeItem.price}</span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeItem.id}
              className="detail-content"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <h1>{activeItem.name}</h1>
              <p>{activeItem.description}</p>
            </motion.div>
          </AnimatePresence>

          <button className="order-button" type="button">
            Order now
          </button>

          <div className="controls" aria-label="Carousel controls">
            <button
              type="button"
              onClick={() => changeItem(-1)}
              aria-label="Previous item"
            >
              ←
            </button>

            <div className="dots">
              {menuItems.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={index === activeIndex ? "dot active" : "dot"}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to ${item.name}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => changeItem(1)}
              aria-label="Next item"
            >
              →
            </button>
          </div>
        </section>
      </section>
    </main>
  );
}