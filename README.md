# Karaca Pizza Lab

Karaca Pizza Lab is a responsive web app for calculating high-protein pizza dough by pizza count, size, measurement unit, and fermentation plan.

## Features

- Choose between 1 and 20 pizzas
- Three sizes: 25 cm small, 30 cm medium, and 40 cm large
- Centimeters by default, with an optional inch display
- Quick, same-day, and 1–5 day cold-fermentation plans
- Automatically scaled dough-ball weight and ingredient quantities
- Per-pizza calories, protein, carbohydrates, and fat
- Adjustable Aro semi-skimmed mozzarella amount
- Optional adjustable olive oil amount
- Live total pizza macros based on dough and toppings
- Per-slice macros for 4-, 6-, or 8-slice pizzas
- Animated SVG pizza with a lifted slice aligned to the missing wedge
- Dark mode by default, with an optional light mode
- Responsive desktop and mobile layouts
- Chef's notes, pizza sauce suggestions, and a video tutorial
- Developer profile: [github.com/MertKRC](https://github.com/MertKRC)

## Base Dough Recipe

The base recipe makes two small 25 cm pizzas:

| Ingredient | Total |
|---|---:|
| White flour | 180 g |
| Vital wheat gluten | 40 g |
| Water | 160 g |
| Salt | 3% of total flour |
| Instant yeast | 0.25% of total flour |

Ingredient quantities scale according to pizza area:

```text
Size scale = (selected diameter / 25)²
```

### Base dough macros

The following values are for one small 25 cm dough ball:

| Macro | Amount |
|---|---:|
| Calories | 383.5 kcal |
| Protein | 26.52 g |
| Carbohydrates | 68.62 g |
| Fat | 2.46 g |

Macros include flour used during stretching.

## Mozzarella and Olive Oil

Default mozzarella recommendations:

| Size | Diameter | Mozzarella |
|---|---:|---:|
| Small | 25 cm | 60 g |
| Medium | 30 cm | 90 g |
| Large | 40 cm | 160 g |

Aro semi-skimmed mozzarella nutrition per 100 g:

- 231 kcal
- 26 g protein
- 4.7 g carbohydrates
- 12 g fat

Olive oil is optional and starts at 0 g:

- 1 g olive oil adds 9 kcal and 1 g fat
- Olive oil adds no protein or carbohydrates

Totals update automatically when mozzarella or olive oil is changed.

## Slice Guide

The pizza is divided into:

- Small: 4 slices
- Medium: 6 slices
- Large: 8 slices

Per-slice calories and macros are calculated by dividing the selected pizza's totals by its slice count. The lifted animated slice and the missing wedge use the same SVG geometry.

## Project Structure

```text
pizza-hamuru/
├── index.html   # Page structure and accessibility labels
├── styles.css   # Responsive styles, themes, and animations
├── script.js    # Recipe calculations and interactions
└── README.md    # Project documentation
```

## Run Locally

The project has no package or build-tool dependencies. From the project directory, start a local HTTP server:

```bash
python -m http.server 5500
```

Then open `http://localhost:5500` in a browser. You can also open `index.html` directly.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- SVG
- CSS Grid and Flexbox

## Developer

[MertKRC on GitHub](https://github.com/MertKRC)

## License

This project is licensed under the [MIT License](./LICENSE).
