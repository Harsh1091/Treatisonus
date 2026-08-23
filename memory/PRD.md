# Latest feature update
- Added referral card with shareable code `ICONIA500`, ₹500 reward messaging, copy confirmation, and WhatsApp sharing using the current site origin.
- Added three clearly labelled sample neighbour testimonials and a Celebration of the Week spotlight with WhatsApp nomination CTA.
- Private enquiry inbox intentionally remains skipped until access requirements are chosen.
- Brand system: Playfair Display headings, Plus Jakarta Sans body, DM Mono micro-labels; warm paper, terracotta, sage, dark olive, and muted neutral palette.

# Treatisonus MVP

## Original problem statement
Build a warm, intimate celebration brand website for four friends living in SMR Vinay Iconia. Treatisonus offers birthday parties, homemade cakes and bakery, anniversaries, get-togethers, live music, and catering. The launch site should excite visitors and move them to WhatsApp or a custom quote enquiry.

## Architecture decisions
- React single-page landing experience with responsive CSS and Lucide icons.
- FastAPI `/api/enquiries` endpoint stores enquiry details in MongoDB using the existing environment configuration.
- WhatsApp-first conversion flow uses the confirmed number `+91 9518067879`; enquiry form remains available as a secondary path.
- Temporary Unsplash/Pexels celebration photography is used until real Treatisonus event photography is available.

## Implemented
- Treatisonus branded hero, navigation, story, service categories, package cards, gallery, and final CTA.
- Celebration selector with selected state and enquiry form synchronisation.
- Custom quote modal with name, phone, celebration, date, guest count, and notes.
- Enquiry persistence and success/error toasts.
- WhatsApp links on hero, story, final CTA, and floating action button.
- Mobile navigation and responsive layouts with no horizontal overflow.

## Prioritized backlog
- P0: Replace temporary gallery imagery with approved Treatisonus event photos and confirm final brand contact details.
- P1: Add an editable admin view for enquiries and package/service content.
- P1: Add Google Business Profile, Instagram links, testimonials, and consent-based Celebration of the Week content.
- P2: Add package customization options and referral-code tracking.