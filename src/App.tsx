import { useMemo, useState } from "react";
import { createTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import CssBaseline from "@mui/material/CssBaseline";
import useMediaQuery from "@mui/material/useMediaQuery";
import Check from "@mui/icons-material/Check";
import Close from "@mui/icons-material/Close";
import StarRounded from "@mui/icons-material/StarRounded";

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

import ThemeProvider from "@components/atoms/ThemeProvider";
import Typography from "@components/atoms/Typography";
import Button from "@components/atoms/Button";
import Paper from "@components/atoms/Paper";
import Chip from "@components/atoms/Chip";
import Switch from "@components/atoms/Switch";

type Plan = {
  name: string;
  tagline: string;
  monthly?: number;
  annual?: number;
  custom?: boolean;
  cta: string;
  featured?: boolean;
  features: string[];
};

const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "For individuals shipping their first product.",
    monthly: 15,
    annual: 12,
    cta: "Start free trial",
    features: [
      "3 projects",
      "5 GB storage",
      "Community support",
      "Basic analytics",
    ],
  },
  {
    name: "Pro",
    tagline: "For growing teams that need more power.",
    monthly: 49,
    annual: 39,
    cta: "Start free trial",
    featured: true,
    features: [
      "Unlimited projects",
      "100 GB storage",
      "Priority support",
      "Advanced analytics",
      "API access",
      "Custom domains",
    ],
  },
  {
    name: "Enterprise",
    tagline: "For organizations with advanced security needs.",
    custom: true,
    cta: "Contact sales",
    features: [
      "Everything in Pro",
      "SSO & SAML",
      "Audit logs",
      "Dedicated manager",
      "99.99% uptime SLA",
    ],
  },
];

type Row = { name: string; values: (string | boolean)[] };
type Group = { label: string; rows: Row[] };

const comparison: Group[] = [
  {
    label: "Usage",
    rows: [
      { name: "Projects", values: ["3", "Unlimited", "Unlimited"] },
      { name: "Team members", values: ["1", "10", "Unlimited"] },
      { name: "Storage", values: ["5 GB", "100 GB", "Custom"] },
    ],
  },
  {
    label: "Features",
    rows: [
      { name: "Analytics dashboard", values: [true, true, true] },
      { name: "Advanced analytics", values: [false, true, true] },
      { name: "Custom domains", values: [false, true, true] },
      { name: "API access", values: [false, true, true] },
      { name: "Audit logs", values: [false, false, true] },
      { name: "SSO & SAML", values: [false, false, true] },
    ],
  },
  {
    label: "Support",
    rows: [
      { name: "Community support", values: [true, true, true] },
      { name: "Priority support", values: [false, true, true] },
      { name: "Dedicated manager", values: [false, false, true] },
      { name: "Uptime SLA", values: [false, false, true] },
    ],
  },
];

const faqs = [
  {
    q: "Can I change plans later?",
    a: "Yes. Upgrade, downgrade, or cancel at any time — changes are prorated to the day.",
  },
  {
    q: "What happens after the free trial?",
    a: "Your 14-day trial converts to the plan you picked. We email you before any charge.",
  },
  {
    q: "Do you offer discounts for annual billing?",
    a: "Annual billing saves you roughly 20% compared to paying month to month.",
  },
];

const TABLE_COLS = "minmax(200px, 1.8fr) repeat(3, 1fr)";

function ValueCell({ value }: { value: string | boolean }) {
  if (typeof value === "string") {
    return (
      <Typography variant="body2" color="text.primary" sx={{ fontWeight: 500 }}>
        {value}
      </Typography>
    );
  }
  return value ? (
    <Check fontSize="small" color="primary" aria-label="Included" />
  ) : (
    <Close
      fontSize="small"
      sx={{ color: "text.disabled" }}
      aria-label="Not included"
    />
  );
}

function App() {
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
  const [annual, setAnnual] = useState(true);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: prefersDark ? "dark" : "light",
          primary: { main: "#635bff" },
          ...(prefersDark
            ? {
                background: { default: "#0a0e1a", paper: "#12172a" },
                text: { primary: "#f5f7fa", secondary: "#9aa4bd" },
                divider: "rgba(255,255,255,0.08)",
              }
            : {
                background: { default: "#f6f9fc", paper: "#ffffff" },
                text: { primary: "#0a2540", secondary: "#425466" },
                divider: "rgba(10,37,64,0.10)",
              }),
        },
        shape: { borderRadius: 14 },
        typography: {
          fontFamily: "Roboto, system-ui, -apple-system, sans-serif",
          h1: { fontWeight: 700, letterSpacing: "-0.025em" },
          h2: { fontWeight: 700, letterSpacing: "-0.02em" },
          h3: { fontWeight: 700, letterSpacing: "-0.02em" },
          h4: { fontWeight: 700, letterSpacing: "-0.02em" },
          button: { textTransform: "none", fontWeight: 600 },
        },
      }),
    [prefersDark],
  );

  const price = (p: Plan) =>
    p.custom ? "Custom" : `$${annual ? p.annual : p.monthly}`;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ bgcolor: "background.default", minHeight: "100vh", pb: 10 }}>
        <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 10 } }}>
          {/* Header */}
          <Stack spacing={2.5} sx={{ alignItems: "center", textAlign: "center" }}>
            <Chip
              label="Pricing"
              color="primary"
              variant="outlined"
              size="small"
              sx={{ fontWeight: 600, letterSpacing: "0.02em" }}
            />
            <Typography
              variant="h1"
              color="text.primary"
              sx={{ fontSize: { xs: 40, md: 56 }, maxWidth: 760 }}
            >
              Pricing that scales with you
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ maxWidth: 560, fontWeight: 400 }}
            >
              Start free and grow into a plan built for your team. No hidden
              fees, cancel anytime.
            </Typography>

            {/* Billing toggle */}
            <Stack
              direction="row"
              spacing={1.5}
              sx={{ mt: 1, alignItems: "center" }}
            >
              <Typography
                variant="body1"
                color={annual ? "text.secondary" : "text.primary"}
                sx={{ fontWeight: 600 }}
              >
                Monthly
              </Typography>
              <Switch
                checked={annual}
                onChange={(e) => setAnnual(e.target.checked)}
                slotProps={{ input: { "aria-label": "Toggle annual billing" } }}
              />
              <Typography
                variant="body1"
                color={annual ? "text.primary" : "text.secondary"}
                sx={{ fontWeight: 600 }}
              >
                Annual
              </Typography>
              <Chip
                label="Save 20%"
                color="primary"
                size="small"
                sx={{ fontWeight: 600 }}
              />
            </Stack>
          </Stack>

          {/* Plan cards */}
          <Box
            sx={{
              mt: { xs: 5, md: 7 },
              display: "grid",
              gap: 3,
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              alignItems: "start",
            }}
          >
            {plans.map((plan) => (
              <Paper
                key={plan.name}
                elevation={plan.featured ? 12 : 0}
                sx={{
                  position: "relative",
                  p: { xs: 3, md: 4 },
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  border: 2,
                  borderColor: plan.featured ? "primary.main" : "divider",
                  transform: { md: plan.featured ? "scale(1.03)" : "none" },
                }}
              >
                {plan.featured && (
                  <Chip
                    icon={<StarRounded />}
                    label="Most popular"
                    color="primary"
                    size="small"
                    sx={{
                      position: "absolute",
                      top: -14,
                      left: "50%",
                      transform: "translateX(-50%)",
                      fontWeight: 600,
                    }}
                  />
                )}

                <Typography
                  variant="h5"
                  color="text.primary"
                  sx={{ fontWeight: 700 }}
                >
                  {plan.name}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1, minHeight: 40 }}
                >
                  {plan.tagline}
                </Typography>

                <Stack
                  direction="row"
                  spacing={0.5}
                  sx={{ mt: 3, alignItems: "baseline" }}
                >
                  <Typography
                    variant="h3"
                    color="text.primary"
                    sx={{ fontWeight: 700 }}
                  >
                    {price(plan)}
                  </Typography>
                  {!plan.custom && (
                    <Typography variant="body1" color="text.secondary">
                      /mo
                    </Typography>
                  )}
                </Stack>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ minHeight: 20, display: "block", mt: 0.5 }}
                >
                  {plan.custom
                    ? "Tailored to your organization"
                    : annual
                      ? "billed annually"
                      : "billed monthly"}
                </Typography>

                <Button
                  variant={plan.featured ? "contained" : "outlined"}
                  color="primary"
                  size="large"
                  fullWidth
                  disableElevation
                  sx={{ mt: 3, py: 1.25 }}
                >
                  {plan.cta}
                </Button>

                <Divider sx={{ my: 3 }} />

                <Stack
                  spacing={1.5}
                  component="ul"
                  sx={{ m: 0, p: 0, listStyle: "none" }}
                >
                  {plan.features.map((f) => (
                    <Stack
                      key={f}
                      direction="row"
                      spacing={1.25}
                      component="li"
                      sx={{ alignItems: "center" }}
                    >
                      <Check fontSize="small" color="primary" />
                      <Typography variant="body2" color="text.primary">
                        {f}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Paper>
            ))}
          </Box>

          {/* Comparison table */}
          <Box sx={{ mt: { xs: 8, md: 12 } }}>
            <Typography
              variant="h4"
              color="text.primary"
              sx={{ mb: 1, textAlign: "center" }}
            >
              Compare plans
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ mb: 4, textAlign: "center" }}
            >
              Every feature, side by side.
            </Typography>

            <Paper
              variant="outlined"
              sx={{ borderColor: "divider", overflow: "hidden" }}
            >
              <Box sx={{ overflowX: "auto" }}>
                <Box sx={{ minWidth: 720 }}>
                  {/* Header row */}
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: TABLE_COLS,
                      alignItems: "end",
                      px: 3,
                      py: 2.5,
                      borderBottom: 1,
                      borderColor: "divider",
                    }}
                  >
                    <Typography variant="subtitle2" color="text.secondary">
                      Features
                    </Typography>
                    {plans.map((plan) => (
                      <Stack
                        key={plan.name}
                        spacing={0.25}
                        sx={{ textAlign: "center" }}
                      >
                        <Typography
                          variant="subtitle1"
                          color={plan.featured ? "primary" : "text.primary"}
                          sx={{ fontWeight: 700 }}
                        >
                          {plan.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {price(plan)}
                          {!plan.custom && "/mo"}
                        </Typography>
                      </Stack>
                    ))}
                  </Box>

                  {/* Groups */}
                  {comparison.map((group) => (
                    <Box key={group.label}>
                      <Box sx={{ px: 3, py: 1.25, bgcolor: "action.hover" }}>
                        <Typography
                          variant="overline"
                          color="text.secondary"
                          sx={{ fontWeight: 700 }}
                        >
                          {group.label}
                        </Typography>
                      </Box>
                      {group.rows.map((row) => (
                        <Box
                          key={row.name}
                          sx={{
                            display: "grid",
                            gridTemplateColumns: TABLE_COLS,
                            alignItems: "center",
                            px: 3,
                            py: 1.75,
                            borderBottom: 1,
                            borderColor: "divider",
                          }}
                        >
                          <Typography variant="body2" color="text.primary">
                            {row.name}
                          </Typography>
                          {row.values.map((v, i) => (
                            <Box
                              key={i}
                              sx={{ display: "flex", justifyContent: "center" }}
                            >
                              <ValueCell value={v} />
                            </Box>
                          ))}
                        </Box>
                      ))}
                    </Box>
                  ))}
                </Box>
              </Box>
            </Paper>
          </Box>

          {/* FAQ */}
          <Box sx={{ mt: { xs: 8, md: 12 } }}>
            <Typography
              variant="h4"
              color="text.primary"
              sx={{ mb: 4, textAlign: "center" }}
            >
              Frequently asked questions
            </Typography>
            <Stack spacing={2} sx={{ maxWidth: 720, mx: "auto" }}>
              {faqs.map((faq) => (
                <Paper
                  key={faq.q}
                  variant="outlined"
                  sx={{ p: 3, borderColor: "divider" }}
                >
                  <Typography
                    variant="subtitle1"
                    color="text.primary"
                    sx={{ fontWeight: 600 }}
                  >
                    {faq.q}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                  >
                    {faq.a}
                  </Typography>
                </Paper>
              ))}
            </Stack>
          </Box>

          {/* Closing CTA */}
          <Paper
            sx={{
              mt: { xs: 8, md: 12 },
              p: { xs: 4, md: 6 },
              textAlign: "center",
              bgcolor: "primary.main",
              color: "primary.contrastText",
              borderRadius: 3,
            }}
          >
            <Typography variant="h4" sx={{ color: "inherit", fontWeight: 700 }}>
              Ready to get started?
            </Typography>
            <Typography
              variant="body1"
              sx={{ mt: 1, mb: 3, color: "inherit", opacity: 0.9 }}
            >
              Try any plan free for 14 days. No credit card required.
            </Typography>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ justifyContent: "center" }}
            >
              <Button
                variant="contained"
                size="large"
                disableElevation
                sx={{
                  bgcolor: "background.paper",
                  color: "primary.main",
                  "&:hover": { bgcolor: "background.paper", opacity: 0.92 },
                }}
              >
                Start free trial
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  color: "primary.contrastText",
                  borderColor: "primary.contrastText",
                  "&:hover": { borderColor: "primary.contrastText" },
                }}
              >
                Talk to sales
              </Button>
            </Stack>
          </Paper>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
