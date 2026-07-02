import MUIRadio from "@mui/material/Radio";
import type { RadioProps as MUIRadioProps } from "@mui/material/Radio";

export type RadioProps = MUIRadioProps;

export default function Radio(props: RadioProps) {
  return <MUIRadio {...props} />;
}
