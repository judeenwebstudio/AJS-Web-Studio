import Image from "next/image";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  Star
} from "lucide-react";

import { AnimatedSection } from "@/components/AnimatedSection";
import { Navbar } from "@/components/Navbar";
import {
  aboutCards,
  blogPosts,
  faqs,
  maintenanceServices,
  portfolio,
  pricing,
  process,
  services,
  stats,
  testimonials
} from "@/data/site";

const ctaBase =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition duration-300 focus:outline-none focus:ring-2 focus:ring-cobalt focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-ink";

const whatsappNumber = "9176585663";
const whatsappLink = `https://wa.me/${whatsappNumber}`;
const instagramLink = "https://www.instagram.com/jn_web_studio?igsh=MTN2NzA0dTdmMnY3Nw%3D%3D";
const socialLinks = [
  { label: "Instagram", href: instagramLink, icon: Instagram },
  { label: "LinkedIn", href: "#contact", icon: Linkedin },
  { label: "Facebook", href: "#contact", icon: Facebook }
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <section id="home" className="relative min-h-screen overflow-hidden pt-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_25%_20%,rgba(11,79,255,0.18),transparent_34%),linear-gradient(135deg,#ffffff_0%,#f5f8ff_45%,#eaf0fb_100%)] dark:bg-[radial-gradient(circle_at_25%_20%,rgba(11,79,255,0.28),transparent_35%),linear-gradient(135deg,#05070d_0%,#09111f_52%,#0a2a66_130%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-white to-transparent dark:from-ink" />

        <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-cobalt/20 bg-white/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-royal backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:text-mist">
              Premium Website Designer & Developer
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-normal text-ink sm:text-6xl lg:text-7xl dark:text-white">
              Building Websites That Grow Brands
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              We design and develop modern websites for NGOs, Restaurants, Gyms, Ecommerce brands, and businesses.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#portfolio" className={`${ctaBase} bg-ink text-white shadow-glow hover:-translate-y-1 hover:bg-royal dark:bg-white dark:text-ink dark:hover:bg-mist`}>
                View Portfolio <ArrowRight size={17} />
              </a>
              <a href="#contact" className={`${ctaBase} border border-black/10 bg-white/70 text-ink backdrop-blur-xl hover:-translate-y-1 hover:border-cobalt/40 hover:text-cobalt dark:border-white/10 dark:bg-white/10 dark:text-white`}>
                Get Free Consultation <ChevronRight size={17} />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((stat, index) => (
                <div key={stat} className="glass-panel p-4" style={{ animationDelay: `${index * 120}ms` }}>
                  <p className="text-sm font-semibold text-ink dark:text-white">{stat}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-cobalt/20 blur-3xl" />
            <div className="glass-panel relative overflow-hidden p-3 shadow-glass">
              <Image
                src="/images/agency-showcase.png"
                alt="Premium website mockups designed by AJS Web Studio"
                width={1400}
                height={900}
                priority
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 grid gap-3 sm:grid-cols-3">
                {["Design", "Speed", "Conversion"].map((item) => (
                  <div key={item} className="rounded-lg border border-white/15 bg-ink/70 p-4 text-white backdrop-blur-xl">
                    <p className="text-xs uppercase tracking-[0.2em] text-blue-100">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatedSection id="about" className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">About AJS Web Studio</p>
          <h2>Professional websites focused on design, speed, conversion, and user experience.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {aboutCards.map(({ title, description, icon: Icon }) => (
            <article key={title} className="glass-panel p-6">
              <Icon className="mb-8 text-cobalt" size={30} />
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{description}</p>
            </article>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection id="services" className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Services</p>
          <h2>Web design and development for brands that need to look credible from the first click.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map(({ title, description, icon: Icon }) => (
            <article key={title} className="group glass-panel p-6 transition duration-300 hover:-translate-y-2 hover:border-cobalt/35">
              <div className="mb-7 grid h-12 w-12 place-items-center rounded-lg bg-cobalt text-white shadow-glow">
                <Icon size={22} />
              </div>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-4 min-h-24 leading-7 text-slate-600 dark:text-slate-300">{description}</p>
              <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cobalt">
                Start this project <ArrowRight className="transition group-hover:translate-x-1" size={16} />
              </a>
            </article>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection id="portfolio" className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Portfolio</p>
          <h2>Sector-focused website concepts with premium structure and conversion-first thinking.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {portfolio.map((project) => (
            <article key={project.title} className="glass-panel overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  width={900}
                  height={620}
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  style={{ objectPosition: "center" }}
                />
              </div>
              <div className="p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cobalt">{project.type}</p>
                <h3 className="mt-3 text-2xl font-semibold">{project.title}</h3>
                <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{project.summary}</p>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className={`${ctaBase} mt-6 border border-black/10 bg-white/70 text-ink hover:border-cobalt/40 hover:text-cobalt dark:border-white/10 dark:bg-white/10 dark:text-white`}>
                  Live Preview <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Process</p>
          <h2>A precise workflow from first conversation to launch day.</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-4">
          {process.map((item) => (
            <article key={item.step} className="glass-panel p-6">
              <span className="text-sm font-semibold text-cobalt">{item.step}</span>
              <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Testimonials</p>
          <h2>Professional feedback from brands built for clarity and growth.</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="glass-panel p-6">
              <div className="mb-5 flex gap-1 text-cobalt">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={17} fill="currentColor" />
                ))}
              </div>
              <p className="leading-7 text-slate-700 dark:text-slate-200">"{testimonial.quote}"</p>
              <div className="mt-7 border-t border-black/10 pt-5 dark:border-white/10">
                <p className="font-semibold">{testimonial.name}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{testimonial.role}</p>
              </div>
            </article>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection id="pricing" className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Pricing</p>
          <h2>Flexible packages for startups, businesses, and premium website builds.</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {pricing.map((plan) => (
            <article key={plan.name} className={`glass-panel p-7 ${plan.featured ? "border-cobalt/45 shadow-glow" : ""}`}>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cobalt">{plan.name}</p>
              <h3 className="mt-4 text-4xl font-semibold">{plan.price}</h3>
              <p className="mt-4 min-h-16 leading-7 text-slate-600 dark:text-slate-300">{plan.description}</p>
              <ul className="mt-7 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-slate-700 dark:text-slate-200">
                    <Check className="mt-0.5 text-cobalt" size={17} />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`${ctaBase} mt-8 w-full ${plan.featured ? "bg-cobalt text-white hover:bg-royal" : "border border-black/10 bg-white/70 text-ink hover:border-cobalt/40 hover:text-cobalt dark:border-white/10 dark:bg-white/10 dark:text-white"}`}>
                Choose Plan
              </a>
            </article>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-normal sm:text-5xl">Questions before we start?</h2>
            <div className="mt-8 flex flex-wrap gap-3">
              {maintenanceServices.map((item) => (
                <span key={item} className="rounded-lg border border-black/10 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            {faqs.map((faq) => (
              <article key={faq.question} className="glass-panel p-6">
                <h3 className="font-semibold">{faq.question}</h3>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Blog Preview</p>
          <h2>Helpful website strategy notes for business owners.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.title} className="glass-panel p-6">
              <p className="text-sm font-semibold text-cobalt">{post.category}</p>
              <h3 className="mt-5 min-h-20 text-xl font-semibold leading-7">{post.title}</h3>
              <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">{post.readTime}</p>
            </article>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection id="contact" className="section-shell pb-12">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="glass-panel p-7">
            <p className="eyebrow">Contact</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-normal sm:text-5xl">Let us build your next website.</h2>
            <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
              Tell us what you are building, redesigning, or improving. We will help shape it into a fast, premium, conversion-ready website.
            </p>
            <div className="mt-8 grid gap-4">
              <a href="mailto:judeenwebstudio@gmail.com" className="flex items-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <Mail className="text-cobalt" size={19} /> judeenwebstudio@gmail.com
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <MessageCircle className="text-cobalt" size={19} /> 9176585663
              </a>
            </div>
            <div className="mt-8 flex gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="grid h-11 w-11 place-items-center rounded-lg border border-black/10 bg-white/70 text-ink transition hover:border-cobalt/40 hover:text-cobalt dark:border-white/10 dark:bg-white/10 dark:text-white" aria-label={label}>
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <form className="glass-panel grid gap-4 p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="field-label">
                Name
                <input className="field-input" type="text" name="name" placeholder="Your name" />
              </label>
              <label className="field-label">
                Email
                <input className="field-input" type="email" name="email" placeholder="you@example.com" />
              </label>
            </div>
            <label className="field-label">
              Project Details
              <textarea className="field-input min-h-40 resize-none" name="message" placeholder="Tell us about your website goals, pages, timeline, and budget." />
            </label>
            <button type="submit" className={`${ctaBase} bg-cobalt text-white shadow-glow hover:bg-royal`}>
              Send Project Enquiry <Send size={17} />
            </button>
          </form>
        </div>
      </AnimatedSection>

      <footer className="border-t border-black/10 px-5 py-12 dark:border-white/10 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/ajs-web-studio-logo.png"
                alt="AJS Web Studio logo"
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">AJS Web Studio</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Website Designer & Developer</p>
              </div>
            </div>
            <p className="mt-5 max-w-md leading-7 text-slate-600 dark:text-slate-300">
              Minimal, premium, conversion-ready websites for NGOs, restaurants, gyms, ecommerce brands, and businesses.
            </p>
          </div>
          <FooterColumn title="Quick Links" links={["Home", "About", "Services", "Portfolio"]} />
          <FooterColumn title="Services" links={["WordPress", "Redesign", "Maintenance", "Landing Pages"]} />
          <FooterColumn
            title="Social"
            links={[
              { label: "Instagram", href: instagramLink },
              { label: "LinkedIn", href: "#contact" },
              { label: "Facebook", href: "#contact" },
              { label: "Email", href: "mailto:judeenwebstudio@gmail.com" }
            ]}
          />
        </div>
      </footer>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-glow transition hover:-translate-y-1"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </main>
  );
}

function FooterColumn({ title, links }: { title: string; links: Array<string | { label: string; href: string }> }) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-4 grid gap-3">
        {links.map((link) => {
          const item = typeof link === "string" ? { label: link, href: "#home" } : link;

          return (
          <a key={item.label} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined} className="text-sm text-slate-500 transition hover:text-cobalt dark:text-slate-400">
            {item.label}
          </a>
          );
        })}
      </div>
    </div>
  );
}
