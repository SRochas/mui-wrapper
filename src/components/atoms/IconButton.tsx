import MUIIconButton from "@mui/material/IconButton";
import type { IconButtonProps as MUIIconButtonProps } from "@mui/material/IconButton";

export type IconButtonProps = MUIIconButtonProps;

export default function IconButton(props: IconButtonProps) {
  return <MUIIconButton {...props} />;
}
