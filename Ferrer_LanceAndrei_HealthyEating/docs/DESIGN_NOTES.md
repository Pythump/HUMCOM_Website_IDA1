# Design Notes: Fresh Plate

Ferrer, Lance Andrei | HUMCOM1 IDA1 | Theme: healthy eating for a diet or lifestyle change

## 1. Target audience

Fresh Plate is for people aged 15 and up who want to start eating healthier: students, cooking beginners and families who may be on a tight budget. They use phones, laptops and tablets, sometimes on mobile data, so pages are light, text is readable and the menu works on small screens.

## 2. Persuasive goal

**Goal:** visitors believe that healthy eating can be simple and affordable, and they try one recipe this week and plan their meals ahead.

**Persuasive elements (all on the site):**
1. Benefit statements: the "Why make the change?" cards and the hero text on Home ("Eat better. Live better.").
2. Clear calls to action: "Find a healthy recipe", "Plan my week" and "Learn the basics" (Home, every recipe page, Help & FAQ, Nutrition Tips).
3. Step-by-step guides and checklists: "Start your lifestyle change" (3 steps), "How to use Fresh Plate" (4 steps), the first-week checklist and the grocery checklist.
4. Tips and reminders: "Six habits to start your lifestyle change" and "Making the change stick" (start small, plan ahead, be flexible).
5. Making the cost visible: the weekly cost chart on Meal Planning shows that a healthy week fits a budget.
6. Relevant media: real food photos, recipe videos and a 30-second intro video.

Claims are honest: no weight-loss promises, no testimonials, no countdowns or pressure.

## 3. Accessibility self-check (POUR)

- **Perceivable (all pages, secondary text):** grey-green secondary text was close to the limit on the sage background. I darkened the `--muted` colour and checked every text element on every page; all are 4.5:1 or higher. Photos have alt text, and the intro video has a captions track.
- **Operable (header on phones):** the menu links were a small, sideways-scrolling row that was hard to tap. I replaced it with a "Menu" button that opens a list of 48px-tall links (it closes with Escape) and added a visible focus ring to every link and button.
- **Understandable (contact form, About Us):** a wrong entry used to give no useful clue. Each field now has an example hint and a specific message beside it, such as "Enter an email like juan@school.edu", and focus moves to the first problem.
- **Robust (all pages):** every page has one h1, landmarks, a skip link, `aria-current` on the active menu item, and a real label for every field (the header search box was missing one). The form's validation attributes also work with JavaScript turned off.

## 4. Design trade-offs

1. **Small photos and light illustrations instead of large high-resolution images.** Pages load faster on mobile data and use less data, at the cost of photos that look slightly soft when enlarged.
2. **YouTube videos instead of video files in the repository.** This keeps the project small and avoids GitHub's file-size limits, but videos need an internet connection and depend on YouTube. I used the privacy-friendly embed address and added a short self-made intro video that is stored in the project.

## 5. Ethical consideration

The site makes no medical or weight-loss promises. Prices and nutrition values are labelled as estimates, and the site says it is not medical advice and suggests seeing a doctor or dietitian for health conditions. The form collects and stores nothing, and it says so. Sources are credited.

## 6. Credits

- Healthy eating guidance: World Health Organization, "Healthy diet" fact sheet (https://www.who.int/news-room/fact-sheets/detail/healthy-diet).
- Recipe videos (YouTube, owned by their creators):
  - Sweet potato chips: https://www.youtube.com/watch?v=hwJDdQUEU_0
  - Ginisang monggo with gulay: https://www.youtube.com/watch?v=1nHEA6rIUbE
  - Omelette with brown rice: https://www.youtube.com/watch?v=4BIaQc7olhE
  - Banana oatmeal pancake: https://www.youtube.com/watch?v=un2taQzkKfg
  - Baked chicken with vegetables: https://www.youtube.com/watch?v=lRFpgprfrUg
  - Lemonade: https://www.youtube.com/watch?v=r3u8jzq1lNU
  - Nutrition tips: https://www.youtube.com/watch?v=81G22t2UHxA
  - Meal planning: https://www.youtube.com/watch?v=bIA1UC4Yfto
- Food photos (images/photos/), owned by their original creators and used for this school project:
  - Veggie omelet with brown rice (omurice): Takes Two Eggs, https://takestwoeggs.com/omurice/
  - Chicken tinola: What's Barb Cooking, https://whatsbarbcooking.com/chicken-tinola-recipe/
  - Baked sweet potato chips: Delicious Meets Healthy, https://www.deliciousmeetshealthy.com/baked-sweet-potato-chips/
  - Lemonade: Eating by Elaine, https://www.eatingbyelaine.com/easy-fresh-squeezed-lemonade-refined-sugar-free/
  - Kare-kare: River Ten Kitchen, https://www.rivertenkitchen.com/easy-kare-kare-recipe.html
  - Ginisang monggo: Panlasang Pinoy, https://panlasangpinoy.com/ginisang-munggo-sauteed-mung-beans/
  - Banana oat pancakes: Kiersten Hickman, https://www.kierstenhickman.com/banana-oatmeal-pancakes-recipe/
  - Baked chicken and vegetables: The Cozy Apron, https://thecozyapron.com/sheet-pan-chicken-thighs/
- Logo, banners, icons, dish illustrations and the intro video were made by the site owner from the photos above. Recipe steps, tips and cost estimates are written in the site owner's own words.
- Tools: the code and text were drafted with the help of an AI assistant (Claude by Anthropic) and reviewed by the site owner.
