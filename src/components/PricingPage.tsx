import { useState } from "react";
import CheckIcon from "@mui/icons-material/Check";
import { createTheme } from "@mui/material/styles";
import ThemeProvider from "@components/atoms/ThemeProvider";
import Typography from "@components/atoms/Typography";
import Paper from "@components/atoms/Paper";
import Button from "@components/atoms/Button";
import Chip from "@components/atoms/Chip";
import Switch from "@components/atoms/Switch";

const theme = createTheme({ palette: { mode: "light" } });

type Plan = {
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

const plans: Plan[] = [
  {
    name: "Starter",
    monthlyPrice: 19,
    annualPrice: 15,
    description: "For solo owners just getting off the ground.",
    features: [
      "Up to 3 team members",
      "1 GB storage",
      "Basic invoicing",
      "Email support",
    ],
    cta: "Get started",
  },
  {
    name: "Growth",
    monthlyPrice: 49,
    annualPrice: 39,
    description: "For small businesses ready to scale up.",
    features: [
      "Up to 10 team members",
      "50 GB storage",
      "Invoicing + recurring billing",
      "Basic analytics",
      "Priority support",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Business",
    monthlyPrice: 99,
    annualPrice: 79,
    description: "For established businesses that need it all.",
    features: [
      "Unlimited team members",
      "500 GB storage",
      "Advanced analytics",
      "Custom integrations",
      "Dedicated support",
    ],
    cta: "Contact sales",
  },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  return (
    <ThemeProvider theme={theme}>
      <div style={{ padding: "64px 24px", textAlign: "center" }}>
        <Chip label="Pricing" color="secondary" size="small" sx={{ mb: 2 }} />
        <Typography variant="h3" component="h1" sx={{ fontWeight: 600, mb: 1.5 }}>
          Simple, transparent pricing
        </Typography>
        <Typography
          variant="body1"
          sx={{ color: "text.secondary", maxWidth: 480, mx: "auto", mb: 4 }}
        >
          Pick the plan that fits your small business today — upgrade any
          time as you grow. No setup fees, cancel whenever.
        </Typography>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 12,
            marginBottom: 48,
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: annual ? 400 : 600 }}>
            Monthly
          </Typography>
          <Switch
            checked={annual}
            onChange={(e) => setAnnual(e.target.checked)}
            slotProps={{ input: { "aria-label": "Toggle annual billing" } }}
          />
          <Typography variant="body2" sx={{ fontWeight: annual ? 600 : 400 }}>
            Annual
          </Typography>
          <Chip label="Save 20%" size="small" color="success" variant="outlined" />
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 24,
            justifyContent: "center",
            alignItems: "stretch",
          }}
        >
          {plans.map((plan) => (
            <Paper
              key={plan.name}
              variant={plan.highlighted ? "elevation" : "outlined"}
              elevation={plan.highlighted ? 6 : 0}
              sx={{
                width: 300,
                p: 4,
                textAlign: "left",
                position: "relative",
                boxSizing: "border-box",
                border: plan.highlighted ? "2px solid" : "1px solid",
                borderColor: plan.highlighted ? "primary.main" : "divider",
              }}
            >
              {plan.highlighted && (
                <Chip
                  label="Most popular"
                  color="primary"
                  size="small"
                  sx={{ position: "absolute", top: -14, left: 24 }}
                />
              )}
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {plan.name}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", minHeight: 40, mt: 0.5 }}
              >
                {plan.description}
              </Typography>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 4,
                  margin: "24px 0",
                }}
              >
                <Typography variant="h3" sx={{ fontWeight: 700 }}>
                  ${annual ? plan.annualPrice : plan.monthlyPrice}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  / month
                </Typography>
              </div>
              <Button
                variant={plan.highlighted ? "contained" : "outlined"}
                fullWidth
                sx={{ mb: 3 }}
              >
                {plan.cta}
              </Button>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <CheckIcon fontSize="small" color="success" />
                    <Typography variant="body2">{feature}</Typography>
                  </div>
                ))}
              </div>
            </Paper>
          ))}
        </div>
      </div>
    </ThemeProvider>
  );
}
