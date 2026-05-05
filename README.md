# Demo Design System

React design system component generated from Figma.

**Source:** [Figma — WireFrame, node 23:2](https://www.figma.com/design/2XrfSpEx1DHx8wfOAnsybc/WireFrame?node-id=23-2)

## Components

### `MainButton`

Primary button with four interaction states: `default`, `hover`, `selected`, `pressed`.

```tsx
import { MainButton } from "demo-design-system";
import "demo-design-system/src/tokens.css";

<MainButton label="Button Text" />
<MainButton label="Button Text" state="hover" />
<MainButton label="Button Text" state="selected" />
<MainButton label="Button Text" state="pressed" />
```

#### Props

| Prop     | Type                                             | Default         |
| -------- | ------------------------------------------------ | --------------- |
| `label`  | `string`                                         | `"Button Text"` |
| `state`  | `"default" \| "hover" \| "selected" \| "pressed"` | `"default"`     |
| ...rest  | `ButtonHTMLAttributes<HTMLButtonElement>`        | —               |

## Design tokens

Defined in [`src/tokens.css`](src/tokens.css).

| Token                         | Value     |
| ----------------------------- | --------- |
| `--color-bg-primary`          | `#1f3a5f` |
| `--color-bg-primary-hover`    | `#2b4f8e` |
| `--color-bg-primary-selected` | `#162b47` |
| `--color-bg-primary-pressed`  | `#0e1d30` |
| `--color-text-inverse`        | `#ffffff` |
| `--radius-lg`                 | `20px`    |
| Body/lg                       | Inter 18 / 28 / 400 |

## Local preview

Open [`demo.html`](demo.html) in a browser.

## Build

```bash
npm install
npm run build
```
