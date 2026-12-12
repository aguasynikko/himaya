# Photos for the HIMAYA site

Drop each photo into this folder at the path below. The site shows a woven
"Photo to come" placeholder until the file exists. Then restart `npm run dev`,
or run `npm run build`, and the photo replaces the placeholder in the same frame,
so the layout does not move.

- **Format:** JPG or WebP. The extension may differ from the one listed: `hero.webp` also fills `home/hero.jpg`.
- **Size:** about 2000px wide, under 400 KB.
- **Shape:** match the aspect ratio. Photos are cropped to fill their frame. Some frames are arches, so keep the subject near the centre.
- **AI concept visuals:** the slots marked Yes are expected to be AI-generated concept renders. They show a small "Concept visual" label. Real photographs do not.
- Never use photos of other real resorts.

| File | Aspect | Page | Slot | AI concept visual |
|---|---|---|---|---|
| `home/hero.jpg` | 16:9 | Home | Resort grounds | Yes (shows a "Concept visual" label) |
| `stay/heritage-deluxe.jpg` | 4:3 | Stay | Heritage Deluxe Room | Yes (shows a "Concept visual" label) |
| `stay/family-suite.jpg` | 4:3 | Stay | Family Suite | Yes (shows a "Concept visual" label) |
| `stay/vip-villa.jpg` | 4:3 | Stay | Executive VIP Villa | Yes (shows a "Concept visual" label) |
| `stay/pool.jpg` | 4:3 | Stay | Swimming pool | Yes (shows a "Concept visual" label) |
| `stay/gym.jpg` | 4:3 | Stay | Fitness gym | Yes (shows a "Concept visual" label) |
| `stay/playground.jpg` | 4:3 | Stay | Kids' playground | Yes (shows a "Concept visual" label) |
| `stay/spa.jpg` | 4:3 | Stay | Spa | Yes (shows a "Concept visual" label) |
| `dine/dining-hall.jpg` | 16:9 | Dine and Shop | Dining hall | Yes (shows a "Concept visual" label) |
| `dine/fine-dining.jpg` | 4:3 | Dine and Shop | Fine-dining degustation | Yes (shows a "Concept visual" label) |
| `dine/poolside-bar.jpg` | 4:3 | Dine and Shop | Poolside bar | Yes (shows a "Concept visual" label) |
| `shop/heritage-mall.jpg` | 4:3 | Dine and Shop | Heritage Shopping Mall | Yes (shows a "Concept visual" label) |
| `culture/grand-theater.jpg` | 4:3 | Culture and Casino | HIMAYA Grand Theater | Yes (shows a "Concept visual" label) |
| `culture/art-gallery.jpg` | 4:3 | Culture and Casino | Filipino Art Gallery | Yes (shows a "Concept visual" label) |
| `culture/workshop.jpg` | 4:3 | Culture and Casino | Cultural workshop | Yes (shows a "Concept visual" label) |
| `culture/casino-floor.jpg` | 4:3 | Culture and Casino | Casino floor | Yes (shows a "Concept visual" label) |
| `chapel/chapel.jpg` | 3:4 | Chapel and Events | HIMAYA Chapel | Yes (shows a "Concept visual" label) |
| `events/grand-ballroom.jpg` | 16:9 | Chapel and Events | Grand Ballroom | Yes (shows a "Concept visual" label) |

Slot names, alt text and captions live in `src/content/images.ts`.
