import React from "react";
import { Button as MuiButton } from "@mui/material";
import type { ButtonProps as MuiButtonProps } from "@mui/material";

// Only include variant, size, and color
type ButtonBaseProps = Pick<MuiButtonProps, "variant" | "size" | "color">;

// Use all except disableRipple
// type ButtonBaseProps = Omit<MuiButtonProps, "disableRipple">;

export interface ButtonProps extends MuiButtonProps {
  label?: string;
}

export const defaultButtonProps: ButtonProps = {
  color: "primary",
  size: "medium",
  variant: "contained",
  children: "Button",
};

export const Button = ({ label, ...rest }: ButtonProps) => (
  <MuiButton {...{ ...defaultButtonProps, ...rest, label }} />
);

Button.propTypes = MuiButton.propTypes;
