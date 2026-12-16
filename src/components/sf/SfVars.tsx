import { sfCssVars } from '@/lib/sfTokens';
import './sf.css';

// Injects the design tokens as CSS variables on .sf. Render once per tree that uses sf components.
export function SfVars() {
  return <style>{`.sf{${sfCssVars}}`}</style>;
}
