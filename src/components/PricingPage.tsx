import { useState } from "react";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { createTheme } from "@mui/material/styles";
import ThemeProvider from "@components/atoms/ThemeProvider";
import Typography from "@components/atoms/Typography";
import Paper from "@components/atoms/Paper";
import Button from "@components/atoms/Button";
import Chip from "@components/atoms/Chip";
import Switch from "@components/atoms/Switch";

// A cohesive brand theme for the page. Primary picks up the accent purple used
// elsewhere in the app (see src/index.css --accent) so the page feels native.
const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#6d28d9" },
    background: { default: "#ffffff" },
    text: { primary: "#08060d", secondary: "#6b6375" },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: "Roboto, system-ui, 'Segoe UI', sans-serif",
    h1: { fontWeight: 700, letterSpacing: "-0.02em" },
    h2: { fontWeight: 700, letterSpacing: "-0.02em" },
    button: { textTransform: "none", fontWeight: 600 },
  },
});

type Plan = {
  name: string;
  monthlyPrice: number;
  annualPrice: number; // effective per-month price when billed annually
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

const plans: Plan[] = [
  {
    name: "Starter",
    monthlyPrice: 15,
    annualPrice: 12,
    description: "For solo owners just getting off the ground.",
    cta: "Start free trial",
    features: [
      "Up to 3 team members",
      "5 GB storage",
      "Basic invoicing",
      "Email support",
    ],
  },
  {
    name: "Growth",
    monthlyPrice: 45,
    annualPrice: 36,
    description: "For small teams ready to scale up.",
    cta: "Start free trial",
    highlighted: true,
    features: [
      "Everything in Starter, plus:",
      "Up to 10 team members",
      "50 GB storage",
      "Recurring billing & reports",
      "Priority support",
    ],
  },
  {
    name: "Business",
    monthlyPrice: 99,
    annualPrice: 79,
    description: "For established businesses that need it all.",
    cta: "Start free trial",
    features: [
      "Everything in Growth, plus:",
      "Unlimited team members",
      "500 GB storage",
      "Advanced analytics",
      "Dedicated account manager",
    ],
  },
];

const faqs: { q: string; a: string }[] = [
  {
    q: "Can I change plans later?",
    a: "Yes. Upgrade or downgrade at any time from your billing settings — changes are prorated automatically.",
  },
  {
    q: "Do I need a credit card to start?",
    a: "No. Every plan starts with a 14-day free trial. No credit card required until you decide to continue.",
  },
  {
    q: "What happens when my trial ends?",
    a: "We'll email you before it ends. Add a payment method to keep going, or your workspace pauses — nothing is deleted.",
  },
  {
    q: "How does annual billing work?",
    a: "Pay for twelve months up front and save 20% versus paying monthly. You can switch billing cadence anytime.",
  },
];

const MAX_WIDTH = 1080;

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);

  return (
    <ThemeProvider theme={theme}>
      <div
        style={{
          textAlign: "left",
          color: theme.palette.text.primary,
          fontFamily: theme.typography.fontFamily,
          minHeight: "100svh",
        }}
      >
        {/* Header */}
        <header
          style={{
            maxWidth: MAX_WIDTH,
            margin: "0 auto",
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
            Ledger<span style={{ color: theme.palette.primary.main }}>ly</span>
          </Typography>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <Button color="inherit">Sign in</Button>
            <Button variant="contained" disableElevation>
              Start free trial
            </Button>
          </div>
        </header>

        {/* Hero */}
        <section
          style={{
            maxWidth: 760,
            margin: "0 auto",
            padding: "48px 24px 8px",
            textAlign: "center",
          }}
        >
          <Chip
            label="14-day free trial · No credit card required"
            color="primary"
            variant="outlined"
            sx={{ mb: 3, fontWeight: 600 }}
          />
          <Typography variant="h1" sx={{ fontSize: { xs: 36, md: 52 }, mb: 2 }}>
            Pricing that grows with your business
          </Typography>
          <Typography variant="h6" component="p" sx={{ color: "text.secondary", fontWeight: 400 }}>
            Simple, transparent plans for small businesses. Start free, upgrade
            when you're ready, and cancel anytime.
          </Typography>
        </section>

        {/* Billing toggle */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            padding: "32px 24px 8px",
          }}
        >
          <Typography
            component="span"
            sx={{ fontWeight: 600, color: annual ? "text.secondary" : "text.primary" }}
          >
            Monthly
          </Typography>
          <Switch
            checked={annual}
            onChange={(e) => setAnnual(e.target.checked)}
            slotProps={{ input: { "aria-label": "Toggle annual billing" } }}
          />
          <Typography
            component="span"
            sx={{ fontWeight: 600, color: annual ? "text.primary" : "text.secondary" }}
          >
            Annual
          </Typography>
          <Chip label="Save 20%" size="small" color="success" sx={{ fontWeight: 700 }} />
        </div>

        {/* Tier cards */}
        <section
          style={{
            maxWidth: MAX_WIDTH,
            margin: "0 auto",
            padding: "24px 24px 8px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
            alignItems: "start",
          }}
        >
          {plans.map((plan) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <Paper
                key={plan.name}
                elevation={plan.highlighted ? 8 : 0}
                sx={{
                  position: "relative",
                  p: 3.5,
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                  border: plan.highlighted ? 2 : 1,
                  borderColor: plan.highlighted ? "primary.main" : "divider",
                  ...(plan.highlighted && { transform: { md: "scale(1.03)" } }),
                }}
              >
                {plan.highlighted && (
                  <Chip
                    label="Most popular"
                    color="primary"
                    size="small"
                    sx={{
                      position: "absolute",
                      top: -14,
                      left: "50%",
                      transform: "translateX(-50%)",
                      fontWeight: 700,
                    }}
                  />
                )}

                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {plan.name}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "text.secondary", mt: 0.5, minHeight: 40 }}
                >
                  {plan.description}
                </Typography>

                <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 20 }}>
                  <Typography variant="h3" component="span" sx={{ fontWeight: 800 }}>
                    ${price}
                  </Typography>
                  <Typography component="span" sx={{ color: "text.secondary", fontWeight: 500 }}>
                    /mo
                  </Typography>
                </div>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  {annual ? "per user, billed annually" : "per user, billed monthly"}
                </Typography>

                <Button
                  variant={plan.highlighted ? "contained" : "outlined"}
                  disableElevation
                  fullWidth
                  size="large"
                  sx={{ mt: 3, mb: 3 }}
                >
                  {plan.cta}
                </Button>

                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {plan.features.map((feature) => (
                    <div key={feature} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <CheckRoundedIcon
                        fontSize="small"
                        sx={{ color: "primary.main", mt: "2px", flexShrink: 0 }}
                      />
                      <Typography variant="body2">{feature}</Typography>
                    </div>
                  ))}
                </div>
              </Paper>
            );
          })}
        </section>

        {/* Enterprise band */}
        <section style={{ maxWidth: MAX_WIDTH, margin: "0 auto", padding: "24px 24px" }}>
          <Paper
            variant="outlined"
            sx={{
              p: 3.5,
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              bgcolor: "grey.50",
            }}
          >
            <div>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Enterprise
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
                Custom limits, SSO, and a dedicated success team for larger
                organizations.
              </Typography>
            </div>
            <Button variant="outlined" size="large">
              Contact sales
            </Button>
          </Paper>
        </section>

        {/* Trust signals */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            justifyContent: "center",
            padding: "8px 24px 24px",
          }}
        >
          <Chip label="SOC 2 Type II" variant="outlined" />
          <Chip label="GDPR compliant" variant="outlined" />
          <Chip label="99.9% uptime SLA" variant="outlined" />
          <Chip label="Cancel anytime" variant="outlined" />
        </div>

        {/* FAQ */}
        <section
          style={{
            maxWidth: 860,
            margin: "0 auto",
            padding: "40px 24px 24px",
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 4 }}>
            Frequently asked questions
          </Typography>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 24,
            }}
          >
            {faqs.map((faq) => (
              <div key={faq.q}>
                <Typography sx={{ fontWeight: 700, mb: 0.5 }}>{faq.q}</Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {faq.a}
                </Typography>
              </div>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <section
          style={{
            maxWidth: MAX_WIDTH,
            margin: "0 auto",
            padding: "24px 24px 64px",
          }}
        >
          <Paper
            elevation={0}
            sx={{
              p: { xs: 4, md: 6 },
              textAlign: "center",
              bgcolor: "primary.main",
              color: "primary.contrastText",
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              Ready to get started?
            </Typography>
            <Typography sx={{ opacity: 0.9, mb: 3 }}>
              Try Ledgerly free for 14 days. No credit card required.
            </Typography>
            <Button
              variant="contained"
              color="inherit"
              size="large"
              disableElevation
              sx={{ color: "primary.main", fontWeight: 700 }}
            >
              Start your free trial
            </Button>
          </Paper>
        </section>
      </div>
    </ThemeProvider>
  );
}
