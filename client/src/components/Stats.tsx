import { useEffect, useState } from "react";

export default function Stats() {
  const stats = [
    { value: 50000, suffix: "+", label: "Active Users" },
    { value: 98, suffix: "%", label: "Success Rate" },
    { value: 24, suffix: "/7", label: "Trading Hours" },
    { value: 150, suffix: "M+", label: "Trades Executed" }
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    stats.forEach((stat, index) => {
      let currentStep = 0;
      const increment = stat.value / steps;

      const timer = setInterval(() => {
        currentStep++;
        if (currentStep <= steps) {
          setCounts(prev => {
            const newCounts = [...prev];
            newCounts[index] = Math.min(Math.floor(increment * currentStep), stat.value);
            return newCounts;
          });
        } else {
          clearInterval(timer);
        }
      }, stepDuration);
    });
  }, []);

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-card/30 to-background">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full" 
          style={{
            backgroundImage: `linear-gradient(hsl(45 100% 50% / 0.5) 1px, transparent 1px), linear-gradient(90deg, hsl(45 100% 50% / 0.5) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-lg border border-primary/20 bg-card/30 hover-elevate"
              data-testid={`stat-${index}`}
            >
              <div className="font-orbitron text-4xl md:text-5xl font-bold text-primary mb-2">
                {counts[index].toLocaleString()}{stat.suffix}
              </div>
              <div className="text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
