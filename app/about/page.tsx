import type { Metadata } from "next";
import { Action, PageHead, SectionHead } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: `${site.name}, ${site.school}: background and approach.`, alternates: { canonical: "/about/" } };

const rows = (list: [string, string][]) => (
  <dl className="mt-10 border-t border-line">
    {list.map(([k, v]) => (
      <div key={k} data-reveal="" className="grid gap-2 border-b border-line py-5 md:grid-cols-12">
        <dt className="label md:col-span-3">{k}</dt><dd className="md:col-span-8">{v}</dd>
      </div>
    ))}
  </dl>
);

export default function About() {
  return (
    <>
      <PageHead label="About" title="About me">
        I&rsquo;m {site.name}, studying {site.school}. I like taking a research idea far enough that it either works on something real or shows me why it does not.
      </PageHead>

      <section className="shell grid gap-8 md:grid-cols-12">
        <div className="space-y-5 leading-relaxed md:col-span-7 md:col-start-4 md:text-lg">
          <p>I came to robotics through electrical engineering, and it shapes how I work: I want to understand something before I trust it. That is why I wrote a neural network in NumPy before using PyTorch, and why I am working through Ogata instead of treating control as a library call.</p>
          <p>My primary interest is now AI safety. Control theory asks when a system stays stable; safety asks a wider version of that question about systems whose behaviour was learned rather than designed.</p>
          <p>I learn by building something and letting it fail. A servo that freezes mid-gesture teaches you about blocking loops, and an arm that reaches perfectly but cannot insert a peg shows what a reward function leaves out.</p>
        </div>
      </section>

      <section className="shell pt-28">
        <SectionHead index="Philosophy" title="How I try to work" />
        {rows([
          ["Say what was measured", "A number comes with the conditions it was measured under, or it does not go up."],
          ["Keep the failures", "A negative result narrows the problem, so it stays in the write-up."],
          ["Meet reality early", "Simulation first, then real hardware as soon as there is a reason to."],
        ])}
      </section>

      <section className="shell pt-28">
        <SectionHead index="Reading" title="On the desk" />
        {rows([
          ["Winter break", "Multi-Agent Reinforcement Learning, by Albrecht, Christianos and Schäfer (MIT Press, 2024)."],
          ["Current", "Modern Control Engineering, by Ogata, implemented chapter by chapter in MATLAB."],
          ["Current", "Linear Algebra and Learning from Data, by Strang."],
        ])}
      </section>

      <section className="shell pt-28">
        <SectionHead index="Toolkit" title="What I build with" />
        {rows([
          ["Languages", "Python, C and C++, MATLAB"],
          ["Learning", "PyTorch, Stable-Baselines3, Gymnasium, Inspect AI"],
          ["Robotics", "ROS 2, Nav2, PX4, Gazebo, PyBullet, MuJoCo"],
          ["Vision and hardware", "OpenCV, Ultralytics, Arduino UNO Q, Jetson"],
        ])}
        <div className="mt-10 md:ml-[25%]"><Action href="/contact/">Get in touch</Action></div>
      </section>
    </>
  );
}
