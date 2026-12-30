/** Everything about the person lives here, so it is easy to change in one place. */
export const site = {
  url: "https://amartya106.github.io",
  name: "Amartya Mishra",
  school: "Electrical Engineering, IIT (BHU)",
  tagline: "Safety is all you need",
  status: "Open to research internships",
  focus: "AI safety",
  github: "https://github.com/Amartya106",
  linkedin: "https://www.linkedin.com/in/amartya-mishra-397b8b230/",
  email: "amartyac106@gmail.com",
  collegeEmail: "amartya.mishra.eee25@itbhu.ac.in",
} as const;

export const nav = [
  { href: "/research/", label: "Research" },
  { href: "/engineering/", label: "Engineering" },
  { href: "/blog/", label: "Blog" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
] as const;

export const interests = [
  { id: "safety", label: "AI Safety", tier: 0, note: "Finding out how models and agents fail, how reliably that can be measured, and what keeps them inside constraints." },
  { id: "robot-learning", label: "Robot Learning", tier: 1, note: "Policies that act on the physical world: reinforcement learning, reward design, and where training stops working." },
  { id: "world-models", label: "World Models", tier: 1, note: "Whether a learned model of dynamics can help an agent cope with situations it was not trained on." },
  { id: "vla", label: "Vision-Language-Action", tier: 1, note: "Models that connect what a robot sees and is told to what it does." },
  { id: "marl", label: "Multi-Agent RL", tier: 2, note: "What a team of learners does together, including when one of them fails." },
  { id: "vision", label: "Computer Vision", tier: 2, note: "Perception, including matching across very different sensors." },
  { id: "control", label: "Control Theory", tier: 2, note: "The reference point for what can be guaranteed." },
  { id: "embodied", label: "Embodied Intelligence", tier: 2, note: "Intelligence that has to live with sensors, actuators and delay." },
  { id: "edge", label: "Edge AI", tier: 2, note: "Inference on the machine that has to act on it." },
] as const;

export type InterestId = (typeof interests)[number]["id"];

export const questions = [
  "Can independently specialized agents collaborate zero-shot through learned communication?",
  "Can attention mechanisms incorporate control structure to improve the robustness of learned policies?",
  "How can embodied agents acquire new skills through exploration and instruction following?",
];
