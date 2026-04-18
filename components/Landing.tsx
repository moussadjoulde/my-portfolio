import Hero from "./sections/Hero"
import Marquee from "./sections/Marquee"
import Technologies from "./sections/Technologies"
import Testimonials from "./sections/Testimonials";
import Formations from "./sections/Testimonials"
import CTA from "./sections/CTA";

export default function Landing() {
    return (
        <div style={{ minHeight: "100vh" }}>
            {/* ══ HERO ══ */}
            < Hero />

            {/* ══ MARQUEE BAND ══ */}
            <Marquee />

            {/* ══ OBJECTIF DE FORMATION ══ */}
            < Formations />

            <div className="divider" style={{ margin: "0 48px" }} />

            {/* ══ TECHS ══ */}
            <Technologies />

            <div className="divider" style={{ margin: "0 48px" }} />

            {/* ══ TESTIMONIALS ══ */}
            <Testimonials
             />

            {/* ══ CTA BAND ══ */}
            <CTA />
        </div>
    );

}