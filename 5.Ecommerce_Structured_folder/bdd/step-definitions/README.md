# step-definitions folder (read this first)

## The big idea in 3 lines

1. A **feature file** (in `bdd/features/`) is written in plain English:
   `When I add "Sauce Labs Backpack" to the cart`
2. A **step definition** (in this folder) is the code that runs for that sentence.
3. The code calls a **page object** (in `src/pages/`), which clicks and types in the browser.

```
bdd/features/cart.feature        bdd/step-definitions/cart.steps.ts    src/pages/InventoryPage.ts
--------------------------       ---------------------------------     ----------------------
When I add "Backpack"   ──────►  When('I add {string} to the cart')  ──►  addToCart(name)
to the cart                      calls this.inventoryPage.addToCart       clicks the button
```

## How to read one step

```ts
When('I add {string} to the cart', async function (this: CustomWorld, productName: string) {
  await this.inventoryPage.addToCart(productName);
});
```

| Part | Meaning |
|---|---|
| `When` | the keyword (Given = setup, When = action, Then = check) |
| `'I add {string} to the cart'` | the sentence to match. `{string}` catches the text in "double quotes" |
| `productName` | the caught text, given to the code |
| `this.inventoryPage` | the page object, shared by every step of the scenario (created by the `PageObjectFactory`, see `bdd/support/world.ts`) |

Other catchers: `{int}` catches a whole number, for example `the cart badge should show 3`.

## Which file has what

| File | Steps for |
|---|---|
| `common.steps.ts` | steps used in many features (open login page, log in as standard user, log out, "I should be on the ... page") |
| `login.steps.ts` | login page |
| `inventory.steps.ts` | Products page: list, sorting, product details |
| `cart.steps.ts` | add/remove items, cart badge, cart page |
| `checkout.steps.ts` | checkout form, overview, order complete |

## Golden rules

- One sentence = one step definition. Never write the same sentence twice (Cucumber will complain: "ambiguous step").
- Given/When/Then are only for readability, Cucumber treats them the same. Use `Then` for checks (`expect`).
- Steps contain no locators. Selectors live in `src/locators/`; actions live in `src/pages/`.
- Never type the password in a feature file. Steps read it from `.env`.
- Check that every sentence has code, without opening a browser: `npm run cucumber:dry`.
