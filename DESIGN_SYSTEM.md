# KodNest Premium Build System
## Design System Documentation

### Design Philosophy
**Calm, Intentional, Coherent, Confident**

This design system prioritizes clarity and purpose over decoration. Every element serves a function. No gradients, glassmorphism, neon colors, or animation noise. The system feels like one mind designed it—consistent, predictable, and professional.

---

## Color System

### Palette
- **Background**: `#F7F6F3` (off-white)
- **Primary Text**: `#111111` (near-black)
- **Accent**: `#8B0000` (deep red)
- **Success**: `#4A7C59` (muted green)
- **Warning**: `#B8860B` (muted amber)

**Rule**: Maximum 4 colors across entire system. Use tints/shades of these colors only when necessary.

### Usage
- Background: Page backgrounds, card backgrounds
- Primary Text: All body text, headings
- Accent: Primary actions, important indicators
- Success: Success states, confirmations
- Warning: Warnings, cautions

---

## Typography

### Headings
- **Font**: Serif (e.g., Georgia, "Times New Roman", serif)
- **Size**: Large, confident
- **Spacing**: Generous (line-height: 1.4)
- **Weight**: Bold (700) for primary headings, Regular (400) for secondary

### Body Text
- **Font**: Clean sans-serif (e.g., -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif)
- **Size**: 16–18px
- **Line Height**: 1.6–1.8
- **Max Width**: 720px for text blocks
- **Weight**: Regular (400) for body, Medium (500) for emphasis

### Rules
- No decorative fonts
- No random sizes—stick to the scale
- Consistent spacing between headings and body

---

## Spacing System

**Consistent Scale**: `8px, 16px, 24px, 40px, 64px`

### Usage
- `8px`: Tight spacing, icon padding
- `16px`: Standard spacing, card padding
- `24px`: Section spacing, larger gaps
- `40px`: Major section breaks
- `64px`: Page-level spacing

**Rule**: Never use random spacing like 13px, 27px, etc. Whitespace is part of the design.

---

## Global Layout Structure

Every page follows this structure:

```
┌─────────────────────────────────────────┐
│ [Top Bar]                               │
├─────────────────────────────────────────┤
│ [Context Header]                        │
├──────────────────┬──────────────────────┤
│                  │                      │
│ Primary          │ Secondary            │
│ Workspace        │ Panel                │
│ (70% width)      │ (30% width)          │
│                  │                      │
├──────────────────┴──────────────────────┤
│ [Proof Footer]                         │
└─────────────────────────────────────────┘
```

### Top Bar
- **Left**: Project name
- **Center**: Progress indicator (Step X / Y)
- **Right**: Status badge (Not Started / In Progress / Shipped)

### Context Header
- Large serif headline
- 1-line subtext
- Clear purpose
- No hype language

### Primary Workspace (70% width)
- Main product interaction area
- Clean cards
- Predictable components
- No crowding

### Secondary Panel (30% width)
- Step explanation (short)
- Copyable prompt box
- Buttons: Copy, Build in Lovable, It Worked, Error, Add Screenshot
- Calm styling

### Proof Footer (persistent bottom section)
Checklist style:
- □ UI Built
- □ Logic Working
- □ Test Passed
- □ Deployed

Each checkbox requires user proof input.

---

## Components

### Buttons

#### Primary Button
- Background: `#8B0000` (deep red)
- Text: White
- Padding: `16px 24px`
- Border: None
- Border Radius: `4px`
- Font: Sans-serif, 16px, Medium (500)

#### Secondary Button
- Background: Transparent
- Text: `#111111`
- Border: `1px solid #111111`
- Padding: `16px 24px`
- Border Radius: `4px`
- Font: Sans-serif, 16px, Medium (500)

#### Hover State
- Transition: `150ms ease-in-out`
- Primary: Background darkens slightly
- Secondary: Background fills with `#111111`, text becomes white

### Inputs
- Border: `1px solid #CCCCCC`
- Border Radius: `4px`
- Padding: `8px 16px` (using spacing scale: xs horizontal, sm vertical)
- Font: Sans-serif, 16px
- Focus: Border color `#8B0000`, outline: `2px solid rgba(139, 0, 0, 0.1)`
- No heavy shadows

### Cards
- Border: `1px solid #E5E5E5`
- Border Radius: `4px`
- Padding: `24px`
- Background: `#FFFFFF`
- No drop shadows

### Status Badges
- Padding: `8px 16px`
- Border Radius: `4px`
- Font: Sans-serif, 14px, Medium (500)
- **Not Started**: Background `#F5F5F5`, Text `#666666`
- **In Progress**: Background `#FFF4E6`, Text `#B8860B`
- **Shipped**: Background `#E8F5E9`, Text `#4A7C59`

---

## Interaction Rules

### Transitions
- Duration: `150–200ms`
- Timing: `ease-in-out`
- No bounce
- No parallax

### Hover States
- Subtle, predictable
- Same effect applied consistently

---

## Error & Empty States

### Error States
- Explain what went wrong
- Provide how to fix it
- Never blame the user
- Use warning color (`#B8860B`)

### Empty States
- Provide next action
- Never feel dead
- Clear, actionable guidance

---

## Implementation Notes

- All components must follow these rules
- No visual drift—everything feels like one system
- Consistency is paramount
- When in doubt, simplify
