import { useState } from "react";
import Button from "@components/atoms/Button";
import Chip from "@components/atoms/Chip";
import Paper from "@components/atoms/Paper";
import Switch from "@components/atoms/Switch";
import TextField from "@components/atoms/TextField";
import Typography from "@components/atoms/Typography";
import "./App.css";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

const plans = [
  {
    name: "Starter",
    eyebrow: "For the side hustle",
    monthly: 19,
    description: "A polished home for your business, with just the essentials.",
    action: "Start free trial",
    features: ["One branded website", "Online booking", "Mobile-friendly checkout", "Email support"],
  },
  {
    name: "Growth",
    eyebrow: "For growing teams",
    monthly: 49,
    description: "Everything you need to turn regular customers into regulars.",
    action: "Start free trial",
    featured: true,
    features: ["Everything in Starter", "Team scheduling", "Automated reminders", "Gift cards & packages", "Sales insights"],
  },
  {
    name: "Scale",
    eyebrow: "For ambitious businesses",
    monthly: 99,
    description: "A flexible setup for teams with bigger plans and busier calendars.",
    action: "Talk to us",
    features: ["Everything in Growth", "Multiple locations", "Priority support", "Custom reports", "Onboarding specialist"],
  },
];

function App() {
  const [yearly, setYearly] = useState(true);
  const [email, setEmail] = useState("");
  const priceFor = (monthly: number) => (yearly ? Math.round(monthly * 0.8) : monthly);

  return (
    <main className="pricing-page">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Juniper home"><span className="brand-mark">j</span>juniper</a>
        <nav aria-label="Primary navigation"><a href="#plans">Plans</a><a href="#compare">What&apos;s included</a><a href="#faq">FAQ</a></nav>
        <Button className="sign-in" variant="text" color="inherit">Sign in</Button>
      </header>

      <section className="hero" id="top">
        <Chip label="Straightforward pricing" className="eyebrow-chip" />
        <Typography component="h1">A better way to run<br />your best work.</Typography>
        <Typography component="p" className="hero-copy">Thoughtful tools for the small businesses that make a neighbourhood feel like home.</Typography>
        <div className="billing-toggle" role="group" aria-label="Billing frequency">
          <Typography component="span" className={!yearly ? "toggle-active" : ""}>Monthly</Typography>
          <Switch checked={yearly} onChange={(event) => setYearly(event.target.checked)} slotProps={{ input: { "aria-label": "Toggle annual billing" } }} />
          <Typography component="span" className={yearly ? "toggle-active" : ""}>Yearly</Typography><span className="save-badge">Save 20%</span>
        </div>
      </section>

      <section className="plan-grid" id="plans" aria-label="Pricing plans">
        {plans.map((plan) => (
          <Paper key={plan.name} elevation={0} className={`plan-card ${plan.featured ? "is-featured" : ""}`}>
            {plan.featured && <span className="recommended">Most popular</span>}
            <div className="plan-heading"><Typography component="p" className="plan-eyebrow">{plan.eyebrow}</Typography><Typography component="h2">{plan.name}</Typography></div>
            <Typography component="p" className="plan-description">{plan.description}</Typography>
            <div className="price-row"><Typography component="span" className="currency">$</Typography><Typography component="span" className="price">{priceFor(plan.monthly)}</Typography><Typography component="span" className="price-suffix">/ month</Typography></div>
            <Typography component="p" className="billing-note">{yearly ? "Billed yearly · cancel anytime" : "Billed monthly · cancel anytime"}</Typography>
            <Button variant={plan.featured ? "contained" : "outlined"} fullWidth size="large" className="plan-button">{plan.action}</Button>
            <div className="feature-list"><Typography component="p" className="included-label">Includes:</Typography><ul>{plan.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul></div>
          </Paper>
        ))}
      </section>

      <section className="trust-row" aria-label="Plan assurances">
        <div><span>↗</span><Typography component="p"><strong>14 days free</strong><br />No card required</Typography></div>
        <div><span>⌁</span><Typography component="p"><strong>Built to flex</strong><br />Upgrade when it fits</Typography></div>
        <div><span>✦</span><Typography component="p"><strong>Here to help</strong><br />Real people, real fast</Typography></div>
      </section>

      <section className="included-section" id="compare">
        <div className="section-intro"><Typography component="p" className="section-kicker">Every plan includes</Typography><Typography component="h2">The good stuff,<br />from day one.</Typography><Typography component="p">Less admin, more of the work that only you can do.</Typography></div>
        <div className="included-grid">
          {[["A home that feels like you", "A beautiful, ready-to-publish site built around your brand."], ["Bookings without back-and-forth", "Let customers find a time, book, and pay in one easy flow."], ["A calmer inbox", "Send confirmations and reminders automatically, in your voice."], ["Your business in focus", "See what is working with clear, useful reporting."]].map(([title, text], index) => (
            <article key={title} className="included-item"><span className="feature-number">0{index + 1}</span><Typography component="h3">{title}</Typography><Typography component="p">{text}</Typography></article>
          ))}
        </div>
      </section>

      <section className="contact-card" id="faq">
        <div><Typography component="p" className="section-kicker">Not sure where to begin?</Typography><Typography component="h2">We&apos;ll help you find your fit.</Typography><Typography component="p">Tell us a little about your business and we&apos;ll send a friendly recommendation.</Typography></div>
        <form className="email-capture" onSubmit={(event) => event.preventDefault()}><TextField type="email" label="Work email" value={email} onChange={(event) => setEmail(event.target.value)} size="small" required /><Button type="submit" variant="contained">Get a recommendation</Button></form>
      </section>

      <footer><a className="brand" href="#top"><span className="brand-mark">j</span>juniper</a><Typography component="p">Tools for the work you care about.</Typography><Typography component="p">© 2026 Juniper, Inc.</Typography></footer>
    </main>
  );
}

export default App;
