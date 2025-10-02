import type { Meta, StoryObj } from "@storybook/react-vite";
import SaveIcon from "@mui/icons-material/Save";
import SendIcon from "@mui/icons-material/Send";
import { Button, defaultButtonProps, type ButtonProps } from "./Button";

// Derive the MAIN prop keys from your defaults (type-safe)
const MAIN_PROP_KEYS = Object.keys(defaultButtonProps) as (keyof ButtonProps)[];

// fallback if propTypes are stripped (keeps things usable)
const fallbackProps = [
  "children",
  "variant",
  "color",
  "size",
  "disabled",
  "fullWidth",
  "href",
  "startIcon",
  "endIcon",
];

// Build argTypes by reading MUI's runtime propTypes.
// Everything in MAIN_PROP_KEYS -> "Main props"; the rest -> "Other props".
function buildArgTypesFromMui(
  Component: any,
  mainKeys: readonly (keyof ButtonProps)[],
  fallbackProps?: string[]
) {
  const argTypes: Record<string, any> = {};

  const all =
    (Component?.propTypes && Object.keys(Component.propTypes)) || fallbackProps;

  for (const name of all) {
    const inMain = mainKeys.includes(name as keyof ButtonProps);
    argTypes[name] = {
      table: { category: inMain ? "Main props" : "Other props" },
    };
  }

  // Optional: Controls for ReactNode props aren't helpful; keep visible in Docs but no control
  for (const k of ["startIcon", "endIcon"]) {
    if (argTypes[k]) argTypes[k].control = false;
  }

  return argTypes;
}

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: "Example/Button",
  component: Button,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: "centered",
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ["autodocs"],
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#action-args
  args: defaultButtonProps,
  argTypes: { ...buildArgTypesFromMui(Button, MAIN_PROP_KEYS, fallbackProps) },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
  args: {
    label: "Button",
  },
};

export const Secondary: Story = {
  args: {
    label: "Button",
  },
};

export const Large: Story = {
  args: {
    size: "large",
    label: "Button",
  },
};

export const Small: Story = {
  args: {
    size: "small",
    label: "Button",
  },
};

export const IconBefore: Story = {
  args: {
    startIcon: <SaveIcon />,
    children: "Save",
  },
};

export const IconAfter: Story = {
  args: {
    endIcon: <SendIcon />,
    children: "Send",
  },
};

export const IconBoth: Story = {
  args: {
    startIcon: <SaveIcon />,
    endIcon: <SendIcon />,
    children: "Save & Send",
  },
};
