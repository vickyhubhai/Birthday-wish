import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import config from "../config";
import { useInView } from "../hooks/useInView";
import { ChevronIcon, ReplayIcon, SafeImage, SendIcon } from "./Shared";

export default function ChatFinale() {
  const { ref, inView } = useInView<HTMLElement>({ rootMargin: "0px", threshold: 0.28 }, true);
  const [visibleCount, setVisibleCount] = useState(0);
  const [typing, setTyping] = useState(false);
  const [read, setRead] = useState(false);
  const [run, setRun] = useState(0);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }, []);

  useEffect(() => {
    if (!inView) return;
    clearTimers();
    setVisibleCount(0);
    setTyping(false);
    setRead(false);
    let time = 450;
    config.chatMessages.forEach((_, index) => {
      timers.current.push(window.setTimeout(() => setTyping(true), time));
      time += index === 0 ? 900 : 760;
      timers.current.push(window.setTimeout(() => {
        setTyping(false);
        setVisibleCount(index + 1);
      }, time));
      time += 480;
    });
    timers.current.push(window.setTimeout(() => setRead(true), time + 150));
    return clearTimers;
  }, [inView, run, clearTimers]);

  const replay = () => {
    clearTimers();
    setVisibleCount(0);
    setTyping(false);
    setRead(false);
    setRun((value) => value + 1);
  };

  return (
    <section id="section-8" className="chat-finale" ref={ref}>
      <div className="chat-aurora" />
      <div className="chat-section-heading">
        <p className="eyebrow">{config.ui.chatEyebrow as string}</p>
        <h2>{config.ui.chatHeading as string}</h2>
      </div>
      <motion.div className="iphone" initial={{ opacity: 0, y: 70, rotateX: 8 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
        <div className="iphone-side-button side-one" /><div className="iphone-side-button side-two" /><div className="iphone-side-button side-three" />
        <div className="iphone-screen">
          <div className="dynamic-island"><i /><span /></div>
          <div className="ios-status">
            <strong>{config.chatMessages[0].timestamp}</strong>
            <div className="status-icons"><span className="signal-bars"><i /><i /><i /><i /></span><svg viewBox="0 0 18 14" aria-label="Wi-Fi"><path d="M1 4.5C5.5.5 12.5.5 17 4.5M4 8c3-2.7 7-2.7 10 0M7.2 11.2c1.1-1 2.5-1 3.6 0" /><circle cx="9" cy="13" r=".8" /></svg><span className="battery"><i /></span></div>
          </div>
          <div className="imessage-header">
            <span className="chat-back" aria-hidden="true"><ChevronIcon direction="left" /></span>
            <SafeImage src={config.memories[2].imageUrl} alt={config.contactName} className="contact-avatar" />
            <div className="contact-copy"><strong>{config.contactName}</strong><span>{config.contactSubtitle}</span><small><i />iMessage · online now</small></div>
            <SafeImage src={config.audio.coverImage} alt="" className="contact-mini-avatar" />
          </div>
          <div className="messages-area" aria-live="polite">
            <div className="chat-day">{config.ui.chatToday as string}</div>
            <AnimatePresence initial={false}>
              {config.chatMessages.slice(0, visibleCount).map((message) => (
                <motion.div className="message-row" key={message.id} initial={{ opacity: 0, y: 18, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 280, damping: 23 }}>
                  <div className="message-bubble">{message.text}</div>
                  <span className="message-time">{message.timestamp}</span>
                </motion.div>
              ))}
            </AnimatePresence>
            <AnimatePresence>
              {typing && (
                <motion.div className="typing-row" initial={{ opacity: 0, y: 8, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.75 }}>
                  <div className="typing-bubble"><i /><i /><i /></div>
                </motion.div>
              )}
            </AnimatePresence>
            <AnimatePresence>{read && <motion.div className="read-receipt" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}>{config.ui.receipt as string}</motion.div>}</AnimatePresence>
          </div>
          <div className="message-composer"><div className="composer-plus">+</div><div className="composer-field"><span>{config.ui.messagePlaceholder as string}</span><SendIcon /></div></div>
          <div className="home-indicator" />
        </div>
      </motion.div>
      <button className="replay-button" onClick={replay}><ReplayIcon />{config.ui.replay as string}</button>
      <p className="chat-credit">{config.chatFooterCredit}</p>
    </section>
  );
}
