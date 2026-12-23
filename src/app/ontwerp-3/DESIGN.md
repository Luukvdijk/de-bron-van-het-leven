# Ontwerp 3: de doek

Idea:        The orange cloth the women dance with in the church's own photo leaves the photo and runs through the whole page.
Metaphor:    Worship dance with cloth. Everything unfurls, hangs and catches wind.
Signature:   One silk ribbon (WebGL, `cloth.ts`). Starts on the cloth in the hero photo, opens into the orange band, becomes the timeline of the story, ends as the footer.
Emotion:     Joy and warmth, "I am welcome here".
Motion verb: Unfurl (uitrollen). Cards, buttons and photos open top-down like cloth. Notes on the prikbord swing in the same wind.
Screenshot:  The hero, where the real cloth turns into the drawn one.

- Close to the current site on purpose: DM Sans, photo hero, orange band, card grid, prikbord, gallery, dark testimonials, orange footer.
- Path: every `<Cloth>` marker (`[data-cloth]`) in the page is a point. Its position and width are the position and width of the ribbon, so the path is responsive through normal CSS.
- One driver: `wind` (scroll speed, smoothed) moves the cloth and the prikbord notes. Idle: the cloth keeps waving slowly.
- Colours: ground #ffffff, ink #202020, muted #55555b, flame #f5571c, deep flame #c4410e (white text passes AA on it), amber #ffc11f.
- Type: step scale from globals.css plus steps 7 and 8 (x 1.25). Weights 400 and 700.
- Reduced motion: no smooth scroll, no wind, no reveals. The cloth is drawn still. No WebGL: the band and footer get a plain gradient.
- Not used: loader, ticker, cursor effects (Luuk's design rules).
