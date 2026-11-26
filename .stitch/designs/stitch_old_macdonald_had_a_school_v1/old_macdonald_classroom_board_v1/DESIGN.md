---
name: Old MacDonald Classroom Board v1
colors:
  surface: '#f9f9ff'
  surface-dim: '#d7dae3'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f3fc'
  surface-container: '#ebedf7'
  surface-container-high: '#e6e8f1'
  surface-container-highest: '#e0e2eb'
  on-surface: '#181c22'
  on-surface-variant: '#414753'
  inverse-surface: '#2d3037'
  inverse-on-surface: '#eef0fa'
  outline: '#717785'
  outline-variant: '#c1c6d5'
  surface-tint: '#005db8'
  primary: '#005cb8'
  on-primary: '#ffffff'
  primary-container: '#1275e2'
  on-primary-container: '#000512'
  inverse-primary: '#aac7ff'
  secondary: '#465f88'
  on-secondary: '#ffffff'
  secondary-container: '#b6d0ff'
  on-secondary-container: '#3f5881'
  tertiary: '#9a4600'
  on-tertiary: '#ffffff'
  tertiary-container: '#c05900'
  on-tertiary-container: '#0d0300'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#aac7ff'
  on-primary-fixed: '#001b3e'
  on-primary-fixed-variant: '#00458d'
  secondary-fixed: '#d6e3ff'
  secondary-fixed-dim: '#aec7f7'
  on-secondary-fixed: '#001b3d'
  on-secondary-fixed-variant: '#2d476f'
  tertiary-fixed: '#ffdbc9'
  tertiary-fixed-dim: '#ffb68c'
  on-tertiary-fixed: '#321200'
  on-tertiary-fixed-variant: '#763400'
  background: '#f9f9ff'
  on-background: '#181c22'
  surface-variant: '#e0e2eb'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

# Design System

## Brand & Style
The design system adopts a clean, modern, and reliable corporate aesthetic. It prioritizes clarity, readability, and structured layout organization, making it ideal for professional web apps and data-dense interfaces. The typography relies on **Inter** to project clean, neutral efficiency.

## Colors
The color palette is built for high fidelity and readability, utilizing a light color mode foundation. 
- **Primary (`#1275e2`)**: A vibrant, trustworthy corporate blue used for primary actions, active states, and key interactive focal points.
- **Secondary (`#5f78a3`)**: A muted slate blue supporting secondary UI elements and structural accents.
- **Tertiary (`#c55b00`)**: A warm amber/orange accent used for highlights and specific callouts.
- **Neutral (`#74777f`)**: A balanced cool grey tone providing high-contrast text and structural borders.

## Typography
The typography stack exclusively uses **Inter** across all headline, body, and label roles to maintain clean, geometric modernist consistency. Scale ranges from dense data labels to prominent headers, optimized for crisp legibility at all screen sizes.

## Layout & Spacing
A structured layout philosophy using standard fluid grids with consistent gutters (`1rem`) and outer margins (`1.5rem`). Spacing scales predictably using standard increments to establish a reliable rhythm across components and structural containers.

## Elevation & Depth
Elevation is primarily communicated through subtle tonal layers, clean borders, and soft shadows, ensuring a polished interface hierarchy without heavy visual clutter.

## Shapes
The design system employs a **Rounded** shape language (`roundedness: 2`), featuring standard `0.5rem` border-radius for baseline components, and larger `1rem` to `1.5rem` radii for containers and cards to give a modern, friendly touch.

## Components
All components adhere to the **Inter** typography, roundedness profile (`0.5rem` default), and primary/neutral color tokens. Buttons feature clear hover states using the primary color (`#1275e2`), and cards utilize clean structural borders.