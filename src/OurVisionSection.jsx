import { createElement } from 'react';
import {
  Award,
  Building2,
  ChartNoAxesCombined,
  Construction,
  Cpu,
  HeartHandshake,
  Landmark,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { ScrollReveal } from './ScrollAnimations';

const visionMetrics = [
  { value: '₹5,600 Cr', label: 'Enterprise Target by 2040' },
  { value: '2032', label: 'Strategic Public Listing (IPO)' },
  { value: '500+', label: 'Skilled Professionals & Workforce' },
];

const visionPillars = [
  {
    icon: Landmark,
    title: 'Corporate Headquarters',
    text: 'We envision establishing a landmark corporate headquarters that reflects our scale, capability, and long-term commitment to infrastructure leadership.',
  },
  {
    icon: Users,
    title: 'High-Performance Team',
    text: 'Our organization will grow into a high-performance team of over 500 skilled professionals aligned with a culture of accountability, innovation, and execution excellence.',
  },
  {
    icon: Cpu,
    title: 'Smart & Sustainable Tech',
    text: 'We will integrate advanced technologies and modern sewage and environmental management systems to ensure sustainable, compliant, and future-ready infrastructure solutions.',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Public Listing',
    text: 'A strategic public listing targeted by 2032 will strengthen our capital foundation and accelerate expansion into larger and more complex development sectors.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Industry Brand',
    text: 'HI-Tech will evolve into a recognized and trusted brand within the infrastructure industry, supported by strong governance, consistent delivery, and measurable impact.',
  },
  {
    icon: Award,
    title: 'Training Academy',
    text: 'We will establish a structured training academy to institutionalize leadership development, technical upskilling, and continuous professional growth across all levels of the organization.',
  },
  {
    icon: HeartHandshake,
    title: 'Employee Welfare',
    text: 'Employee welfare will remain central to our growth strategy through comprehensive health coverage, structured skill development, performance-linked incentives, and long-term financial security frameworks.',
  },
  {
    icon: Sparkles,
    title: 'Vision & Excellence Forum',
    text: 'We will institutionalize an annual Vision & Excellence Forum to recognize achievement, reinforce company values, and strengthen organizational culture.',
  },
  {
    icon: Construction,
    title: 'Mega Public Infrastructure',
    text: 'Our long-term expansion will include airport, hospital, and other large-scale public infrastructure projects, strengthening our presence in high-impact development sectors.',
  },
];

function VisionMetricCard({ value, label, index }) {
  return (
    <ScrollReveal direction="up" delay={index * 90}>
      <article className="vision-metric-card">
        <p className="vision-metric-value">{value}</p>
        <p className="vision-metric-label">{label}</p>
      </article>
    </ScrollReveal>
  );
}

function VisionPillarCard({ pillar, index }) {
  return (
    <ScrollReveal direction="up" delay={index * 65}>
      <article className="vision-pillar-card" role="listitem">
        <div className="vision-pillar-icon">
          {createElement(pillar.icon, { 'aria-hidden': true, strokeWidth: 1.8 })}
        </div>
        <h3>{pillar.title}</h3>
        <p>{pillar.text}</p>
      </article>
    </ScrollReveal>
  );
}

export default function OurVisionSection() {
  return (
    <section className="vision-section relative overflow-hidden border-t border-slate-200 py-20 md:py-28">
      <div className="vision-blueprint" aria-hidden="true" />
      <div className="vision-section-content relative z-10 mx-auto max-w-7xl px-6">
        <ScrollReveal direction="up" className="vision-header">
          <p className="vision-eyebrow">Our Vision</p>
          <h2 className="vision-heading">
            Building Infrastructure That{' '}
            <span className="vision-heading-accent">Shapes Tomorrow</span>
          </h2>
          <p className="vision-lead">
            To become a ₹5,600 Cr infrastructure enterprise by 2040, delivering simplified,
            technology-driven solutions with operational excellence and sustainable impact.
          </p>
        </ScrollReveal>

        <div className="vision-metrics" aria-label="Vision targets">
          {visionMetrics.map((metric, index) => (
            <VisionMetricCard key={metric.value} {...metric} index={index} />
          ))}
        </div>

        <div className="vision-pillar-grid" role="list" aria-label="Strategic vision pillars">
          {visionPillars.map((pillar, index) => (
            <VisionPillarCard key={pillar.title} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
