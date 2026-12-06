import { useEffect, useState } from 'react';
import type { PanelTopic } from './Navbar';

interface PanelModalProps {
  topic: PanelTopic | null;
  onClose: () => void;
}

interface TopicContent {
  title: string;
  lead: string;
  items?: { label: string; detail: string }[];
  isForm?: boolean;
  submitLabel?: string;
}

const TOPIC_MAP: Record<PanelTopic, TopicContent> = {
  labs: {
    title: 'Mainframe Labs',
    lead: 'Experimental interfaces, spatial video tools, and bespoke generative systems built in small, focused sprints.',
    items: [
      {
        label: 'A.R.I.A Interface Studies',
        detail: 'Responsive conversational surfaces driven by motion and physical input.',
      },
      {
        label: 'Temporal Scrubbing Engine',
        detail: 'Frame-accurate browser video instruments calibrated to pointer kinematics.',
      },
      {
        label: 'Kinetic Typography Kit',
        detail: 'Variable-axis editorial type pairings engineered for high-contrast screens.',
      },
    ],
  },
  studio: {
    title: 'The Studio',
    lead: 'Mainframe is an independent creative agency partnering with founders, cultural institutions, and product teams from first sketch to launch.',
    items: [
      {
        label: 'Brand & Identity Systems',
        detail: 'Naming, visual language, art direction, and living design foundations.',
      },
      {
        label: 'Flagship Digital Products',
        detail: 'Interactive launches, editorial web experiences, and tactile software.',
      },
      {
        label: 'Motion & Direction',
        detail: 'Title sequences, real-time 3D scenes, and product films.',
      },
    ],
  },
  openings: {
    title: 'Openings',
    lead: 'We keep our team deliberately small and senior. If your craft speaks for itself, write to us.',
    items: [
      {
        label: 'Staff Creative Technologist',
        detail: 'Full-time · Remote / New York — WebGL, motion systems, React.',
      },
      {
        label: 'Senior Brand Designer',
        detail: 'Full-time · London / Remote — Typography, art direction, systems.',
      },
      {
        label: 'Design Engineer',
        detail: 'Contract or Full-time — Interaction polish and frontend architecture.',
      },
    ],
  },
  shop: {
    title: 'Mainframe Shop',
    lead: 'Limited-edition monographs, studio objects, and licensed display specimens released seasonally.',
    items: [
      {
        label: 'Issue 04 — Adaptive Form',
        detail: '240-page Swiss-bound studio monograph · Shipping Autumn.',
      },
      {
        label: 'Mainframe Desk Mat',
        detail: 'Heavyweight matte merino wool · Limited batch of 150.',
      },
    ],
  },
  operate: {
    title: 'How We Operate',
    lead: 'Short feedback loops, direct principal involvement, and zero layers of account translation.',
    items: [
      {
        label: '01. Frame the Thesis',
        detail: 'One week to align on positioning, audience, and visual conviction.',
      },
      {
        label: '02. Build in Live Prototypes',
        detail: 'We review working software and motion studies rather than static slide decks.',
      },
      {
        label: '03. Ship with Craft',
        detail: 'Production code, performance tuning, and thoughtful handoff.',
      },
    ],
  },
  pitch: {
    title: 'Pitch Us an Idea',
    lead: 'Tell us what you are building, your timeline, and what success looks like.',
    isForm: true,
    submitLabel: 'Send pitch',
  },
  hello: {
    title: 'Send a Brief Hello',
    lead: 'No formal deck needed—drop a note and our partners will reply directly.',
    isForm: true,
    submitLabel: 'Send note',
  },
  contact: {
    title: 'Get in Touch',
    lead: 'New commissions, collaborations, and press inquiries: hello@mainframe.co',
    isForm: true,
    submitLabel: 'Send inquiry',
  },
};

export function PanelModal({ topic, onClose }: PanelModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    setSubmitted(false);
  }, [topic]);

  useEffect(() => {
    if (!topic) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [topic, onClose]);

  if (!topic) return null;

  const content = TOPIC_MAP[topic];

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    if (!name.trim() || !trimmedEmail || !message.trim()) {
      setError('Please complete all fields before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="panel-title"
      className="fixed inset-0 z-20 flex items-center justify-center bg-black/75 backdrop-blur-md p-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-white/20 bg-black/95 p-6 sm:p-8 text-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <h2
            id="panel-title"
            className="font-heading text-2xl sm:text-[28px] tracking-tight text-white"
          >
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="rounded-full border border-white/25 px-3 py-1 text-xs text-white/80 hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

        <p className="text-[15px] sm:text-base leading-relaxed text-white/80 mb-6">
          {content.lead}
        </p>

        {content.items && (
          <div className="divide-y divide-white/15 border-t border-b border-white/15">
            {content.items.map((item) => (
              <div key={item.label} className="py-4">
                <div className="text-[15px] font-medium text-white mb-1">
                  {item.label}
                </div>
                <div className="text-sm text-white/65 leading-relaxed">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        )}

        {content.isForm &&
          (submitted ? (
            <div className="rounded-xl border border-white/20 bg-white/5 p-5">
              <p className="text-base text-white mb-2">
                Note received. Thank you, {name.trim()}.
              </p>
              <p className="text-sm text-white/70 mb-4">
                We will follow up at {email.trim()} shortly.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center bg-white text-black rounded-full text-sm px-5 py-1.5 hover:bg-white/85 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="mf-name"
                  className="block text-xs text-white/65 mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="mf-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-lg border border-white/20 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="mf-email"
                  className="block text-xs text-white/65 mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="mf-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-lg border border-white/20 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="mf-message"
                  className="block text-xs text-white/65 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="mf-message"
                  rows={3}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tell us about your project or idea..."
                  className="w-full rounded-lg border border-white/20 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-red-300">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white/25 px-4 py-1.5 text-sm text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-white text-black px-5 py-1.5 text-sm hover:bg-white/85 transition-colors cursor-pointer"
                >
                  {content.submitLabel ?? 'Submit'}
                </button>
              </div>
            </form>
          ))}
      </div>
    </div>
  );
}
