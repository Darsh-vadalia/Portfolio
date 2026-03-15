import { useEffect, useRef } from "react";

export default function Portfolio() {
  const gridRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = gridRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const lines: { x: number; y: number; speed: number }[] = [];

    for (let i = 0; i < 50; i++) {
      lines.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        speed: Math.random() * 0.5 + 0.2,
      });
    }

    let frame: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "rgba(0,0,0,0.05)";

      lines.forEach((l) => {
        ctx.beginPath();
        ctx.moveTo(l.x, 0);
        ctx.lineTo(l.x, canvas.height);
        ctx.stroke();

        l.x += l.speed;
        if (l.x > canvas.width) l.x = 0;
      });

      frame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const skills = [
    "LLM Engineering",
    "AI Product Design",
    "Generative AI",
    "AI Automation",
    "Data Intelligence",
    "AI Prototyping",
    "Model Deployment",
    "AI System Architecture",
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#111] font-sans">
      <canvas ref={gridRef} className="fixed inset-0 -z-10" />

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-8 max-w-7xl mx-auto">
        <h1 className="text-lg font-semibold tracking-widest">
          DARSH VADALIA
        </h1>

        <div className="flex gap-10 text-sm text-gray-600">
          <a href="#about" className="hover:text-black">About</a>
          <a href="#skills" className="hover:text-black">Expertise</a>
          <a href="#contact" className="hover:text-black">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-10 pt-24 pb-32 grid md:grid-cols-2 gap-20 items-center">
        <div>
          <p className="uppercase tracking-[0.3em] text-xs text-gray-500 mb-6">
            Artificial Intelligence
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-8">
            Designing
            <br />
            Intelligent
            <br />
            Digital Systems
          </h1>

          <p className="text-gray-600 text-lg max-w-lg mb-10">
            I build modern AI-powered products and intelligent automation
            systems using machine learning, large language models, and
            advanced data technologies.
          </p>

          
        </div>

        <div className="bg-white shadow-xl rounded-2xl p-10 border border-gray-100">
          <h3 className="text-xl font-semibold mb-6">Core Focus</h3>

          <ul className="space-y-4 text-gray-600">
            <li>• Building Generative AI Applications</li>
            <li>• Designing AI Product Experiences</li>
            <li>• Deploying Machine Learning Systems</li>
            <li>• Automating workflows using AI</li>
          </ul>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="max-w-5xl mx-auto px-10 pb-32 text-center"
      >
        <h2 className="text-3xl font-semibold mb-6">About</h2>

        <p className="text-gray-600 leading-relaxed text-lg">
          I'm an AI-focused technologist passionate about building intelligent
          systems that merge data, automation, and modern machine learning
          techniques. My work focuses on creating scalable AI solutions and
          experimenting with next-generation generative technologies.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-7xl mx-auto px-10 pb-32">
        <h2 className="text-3xl font-semibold mb-16 text-center">
          Expertise
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm hover:shadow-md transition"
            >
              <p className="font-medium">{skill}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="max-w-4xl mx-auto px-10 pb-32 text-center"
      >
        <h2 className="text-3xl font-semibold mb-6">Contact</h2>

        <p className="text-gray-600 mb-10">
          Open to collaborations, AI product development, and research
          opportunities.
        </p>

        
      </section>

      <footer className="text-center py-10 text-gray-400 border-t">
        © 2026 Darsh Vadalia
      </footer>
    </div>
  );
}