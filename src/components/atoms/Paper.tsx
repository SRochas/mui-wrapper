import MUIPaper from "@mui/material/Paper";
import type { PaperProps as MUIPaperProps } from "@mui/material/Paper";

export type PaperProps = MUIPaperProps;

export default function Paper(props: PaperProps) {
  return <MUIPaper {...props} />;
}
