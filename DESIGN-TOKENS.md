# Karegar Aether design tokens

The tokens live in [src/index.css](src/index.css). Mobile values apply below 720px, tablet values apply from 720px through 1023px, and desktop values apply from 1024px. Content typography uses discrete sizes at these breakpoints. Decorative artwork can scale fluidly.

## Typography

| Role | Family and weight | Desktop | Tablet | Mobile | Line height | Tracking |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Display | Manrope 700 | 68px | 54px | 42px | 1.04 | −0.045em |
| Page H1 | Manrope 700 | 56px | 46px | 36px | 1.08 | −0.035em |
| Section H2 | Manrope 700 | 44px | 38px | 32px | 1.12 | −0.03em |
| Section H3 | Manrope 600 | 28px | 25px | 22px | 1.20 | −0.02em |
| Card H4 | Manrope 600 | 21px | 20px | 18px | 1.25 | −0.015em |
| Lead | Inter 400 | 19px | 18px | 16px | 1.65 | 0 |
| Body | Inter 400 | 16px | 16px | 15px | 1.65 | 0 |
| Secondary | Inter 400 | 14px | 14px | 13px | 1.55 | 0 |
| Caption | Inter 400 | 12px | 12px | 12px | 1.55 | 0 |
| Eyebrow | IBM Plex Mono 500 | 11px | 11px | 10px | 1.50 | 0.10em |
| Metadata | IBM Plex Mono 400 | 12px | 11px | 10px | 1.50 | 0.02em |

| Component role | Desktop | Tablet | Mobile |
| --- | ---: | ---: | ---: |
| Navbar wordmark and hero name | 17px | 17px | 15px |
| Brand tagline | 9px | 9px | 8px |
| Navigation, skill and tool labels | 14px | 13px | 13px |
| Hero description | 18px | 18px | 16px |
| Credibility text | 13px | 13px | 12px |
| Core skill, service and research titles | 21px | 20px | 19px |
| Skill and tool categories, achievement titles | 20px | 19px | 18px |
| Journey milestones, skill detail and case study subsections | 22px | 20px | 19px |
| Journey, project, service and research copy | 15px | 15px | 14px |
| Selected technology | 24px | 22px | 20px |
| Technology relationships | 13px | 13px | 12px |
| Featured project title | 26px | 24px | 21px |
| Work filters | 13px | 13px | 12px |
| Work tags | 12px | 12px | 11px |
| Case study section title | 32px | 28px | 25px |
| Achievement result | 44px | 40px | 36px |
| Credential title | 18px | 17px | 16px |
| About page title | 56px | 46px | 38px |
| Biography | 17px | 16px | 16px |
| Insights title scale for entries | 23px | 20px | 18px |

Work, Services, Achievements, Insights and Contact use the H2 scale for the route title while keeping page heading semantics. Dates, status badges and short technical labels use the eyebrow size at weight 400. The technology explanation and contact supporting copy use 14px and 16px Inter, respectively. Architecture nodes use Inter 600 at 14px on desktop and tablet and 13px on mobile. Their metadata uses 11px IBM Plex Mono and the detail heading uses 20px Manrope 600. Footer branding is 16px. Footer links use 13px Inter and the attribution uses 11px.

## Layout and spacing

| Token | Desktop | Tablet | Mobile |
| --- | ---: | ---: | ---: |
| Max content width | 1200px | 960px | Fluid |
| Outer gutter | 32px | 24px | 20px |
| Section block padding | 112px | 88px | 64px |
| Grid gutter | 24px | 20px | 16px |
| Card padding | 28px | 24px | 20px |
| Internal card gap | 16px | 14px | 12px |
| Heading to description | 16px | 14px | 12px |
| Description to CTA | 24px | 20px | 20px |
| Paragraph gap | 16px | 16px | 14px |
| Navbar height | 76px | 72px | 68px |

The shared spacing scale is 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 112, 120 and 128px. The 10, 14, 28 and 88px values serve the explicitly specified gaps, padding and tablet section rhythm.

- Navbar logo to wordmark is 10px. Desktop navigation links use a 28px gap, and the theme control is 40×40px.
- The desktop hero has a 660px minimum height, a 58:42 split, a 48px column gap and artwork up to 460px wide. On mobile it stacks with 80px top and 48px bottom padding. Name to title is 12px, title to description is 20px, description to actions is 28px and the action gap is 12px.
- Work uses 12px from eyebrow to title, 16px from title to description, 28px from description to filters and 24px from filters to the grid. Cards use 16:10 artwork, 24px copy padding, 10px from title to description and 16px from description to tags. Actions get at least 20px above their text. ProofWork spans both columns on tablet and desktop.
- Cards use a 16px radius. Core skill cards have a 190px minimum height and use 24px padding and a 20px grid gap on tablet and desktop. Their mobile padding and gap are 20px and 16px.
- Journey panels use 24px padding and a 32px milestone gap. The timeline is up to 900px wide. Its 12px nodes sit on a 1px rail 12px from the left, with 24px between a node edge and the milestone panel.
- The technology explorer uses 16px gaps and two equal-width panels on tablet and desktop. Panels use 24px padding above mobile and 20px on mobile, where the panels stack beneath a horizontal selector. Skills groups use a 32px gap.
- Buttons use a 48px minimum height, 20px horizontal padding, 12px radius and Inter 600 at 14px. Filters use 38px height and 16px horizontal padding above mobile and 36px height and 14px padding on mobile. Filters are 8px apart and wrap when space runs out.
- Form labels use 12px Inter 600. Inputs and select controls are 52px tall with 16px horizontal padding. Field text uses 15px Inter 400. Labels sit 8px above fields, and fields are grouped with a 20px gap. Footer groups use a 32px gap.

## Motion

| Interaction | Duration |
| --- | ---: |
| Button hover | 160ms |
| Icon movement and filter selection | 180ms |
| Card hover, technology selection and modal token | 220ms |
| Timeline expansion and collapse | 300ms |
| Route entrance and mobile navigation | 280ms |
| Scroll reveal | 450ms |
| Hero entrance | 650ms |

Transitions use `cubic-bezier(0.22, 0.61, 0.36, 1)`. Card lift is 4px and project-art hover scale is capped at 1.02. Reduced motion shows revealed content immediately and removes animated travel. The modal token is available for certificate previews when those assets are supplied.

## Before and after

The values below are from the portfolio at 1440px, 768px and 390px, in that order.

| Measured item | Before | After |
| --- | --- | --- |
| Home display heading | 104 / 64.5 / 48px | 68 / 54 / 42px |
| Home Work heading | 78 / 53.8 / 42px | 44 / 38 / 32px |
| Work route heading | 108 / 69.1 / 50px | 44 / 38 / 32px |
| Home core section padding | 120 / 120 / 100px | 112 / 88 / 64px |
| Navbar height | 89 / 81 / 81px | 76 / 72 / 68px |
| Filter height and gap | 40px height and 12px gap | 38 / 38 / 36px height and 8px gap |
| Primary button | 50px height and 11px IBM Plex Mono | 48px height and 14px Inter 600 |
| Contact input | 41px height and 13px Inter | 52px height and 15px Inter |
