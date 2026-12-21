# V3 — hero and page structure

The feedback called for a substantially stronger hero and a page whose sections
follow a clear logic. This pass changes both the opening composition and the
relationship between the sections.

## Opening

The approved headline now occupies the full content width. Its second line is
offset to the right, while the supplied luminous cut leads through the lower
part of the composition. Supporting copy and actions sit below the headline.
The payoff appears in the upper right on desktop and below the actions on mobile.

The hero deliberately expands beyond the original 56 px heading scale, reaching
112 px on desktop. This is a scoped display treatment responding to the latest
design direction. Tablet has a shorter composition; mobile uses four readable
lines. The family, colors, wordmark and source artwork remain unchanged.

## Page sequence

1. **Hero:** explain the promise and offer a conversation or a route into services.
2. **Services:** connect the visitor's business problem to discovery or implementation.
   Discovery includes possible next steps; adoption is visibly part of delivery.
3. **Approach:** explain how the work proceeds with the client's team.
4. **About:** explain the independent perspective and hands-on role, with the name
   story as a supporting aside.
5. **Contact:** provide one direct email invitation.

The separate challenge and brand-story sections have been incorporated into
services and About. This removes repeated introductions. Header links now map
directly to the main sections. The two service-detail routes remain available.

## Implementation and review

Homepage styles now live in CSS Modules. Superseded global homepage rules and
components were removed; shared shell and service styles remain separate. The
social image follows the new staggered headline composition. No dependency or
backend changes were needed.

All 38 public brand assets remain byte-identical to their originals. Supporting
copy remains proposed copy; no clients, metrics, credentials, prices or fixed
deliverables have been invented. Contact remains `website@segasa.nl`.

- [V3 hero](screenshots/v3/hero-desktop-1440.jpg)
- [V3 full homepage](screenshots/v3/home-desktop-1440.jpg)
- [Verification](verification.md)
- [V2 full homepage](screenshots/v2/home-desktop-1440.jpg)
- [V2 source archive](archive/segasa-v2-source.zip)
- [V2 verification](verification-v2.md)

The original source package, earlier source archives and screenshots are retained.
