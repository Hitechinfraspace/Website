import { createElement, useRef } from 'react';
import {
  Building2,
  Cog,
  Earth,
  Handshake,
  ShieldCheck,
  Timer,
} from 'lucide-react';

const objectives = [
  {
    icon: Timer,
    text: 'Deliver quality projects within defined timelines and approved budgets.',
  },
  {
    icon: Handshake,
    text: 'Maintain transparency, trust, and long-term partnerships with government authorities.',
  },
  {
    icon: Cog,
    text: 'Continuously upgrade technology and adopt best practices in infrastructure development.',
  },
  {
    icon: ShieldCheck,
    text: 'Uphold the highest standards of integrity, safety, and regulatory compliance.',
  },
  {
    icon: Building2,
    text: 'Leverage modern equipment, skilled manpower, and efficient project management systems.',
  },
  {
    icon: Earth,
    text: 'Build sustainable and cost-effective infrastructure that benefits society at large.',
  },
];

export default function MissionObjectives() {
  const sceneRef = useRef(null);

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;

    const scene = sceneRef.current;
    if (!scene) return;

    const bounds = scene.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    scene.style.setProperty('--mission-tilt-x', `${(0.5 - y) * 2.2}deg`);
    scene.style.setProperty('--mission-tilt-y', `${(x - 0.5) * 2.8}deg`);
  };

  const handlePointerLeave = () => {
    const scene = sceneRef.current;
    if (!scene) return;

    scene.style.setProperty('--mission-tilt-x', '0deg');
    scene.style.setProperty('--mission-tilt-y', '0deg');
  };

  return (
    <div
      ref={sceneRef}
      className="mission-objectives-scene"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="mission-objectives-card">
        <div className="mission-card-heading">
          <p className="mission-eyebrow">CORE OBJECTIVES</p>
        </div>

        <div className="mission-bullseye" aria-hidden="true">
          <span className="mission-bullseye-ring mission-bullseye-ring-outer" />
          <span className="mission-bullseye-ring mission-bullseye-ring-middle" />
          <span className="mission-bullseye-ring mission-bullseye-ring-inner" />
          <span className="mission-bullseye-core" />
          <span className="mission-bullseye-axis mission-bullseye-axis-x" />
          <span className="mission-bullseye-axis mission-bullseye-axis-y" />
        </div>

        <ul className="mission-objectives-grid" aria-label="Core objectives">
          {objectives.map((objective, index) => (
            <li
              className="mission-objective"
              key={objective.text}
              style={{ '--objective-index': index }}
            >
              <span className="mission-objective-icon" aria-hidden="true">
                {createElement(objective.icon)}
              </span>
              <p>{objective.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
