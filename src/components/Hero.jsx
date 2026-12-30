import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PrismaticSlats from "./PrismaticSlats";
import TextScatter from "./TextScatter";

export default function Hero() {
  return (
    <section
      className="hero-section"
      style={{
        position: "relative",
        overflow: "hidden",
        width: "100vw",
        maxWidth: "100%",
        minHeight: "calc(100svh - 72px)",
        margin: 0,
        padding: "0 clamp(16px, 5vw, 48px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        boxSizing: "border-box",
      }}
    >
      <PrismaticSlats />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: 820,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "40px 0",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            fontSize: "clamp(2.2rem, 6vw, 4.2rem)",
            fontWeight: 700,
            lineHeight: 1.12,
            marginBottom: 16,
            background: "none",
          }}
        >
          <TextScatter text="Hi, I'm Keerthana" spread={72} gradient />
        </motion.h1>

        <p
          className="hero-subtitle"
          style={{
            fontSize: "clamp(0.92rem, 1.8vw, 1.2rem)",
            lineHeight: 1.6,
            maxWidth: 640,
            marginBottom: 28,
          }}
        >
          <TextScatter
            text="React.js Developer • UI/UX Designer • Creative Frontend Engineer"
            spread={42}
          />
        </p>

        <Link to="/contact" className="btn">
          Hire Me
        </Link>
      </div>
    </section>
  );
}
