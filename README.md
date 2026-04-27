# Amazon Product Test Cases

This project has two small automation scripts written with `Puppeteer`.

I made them to test a basic shopping flow on Amazon: search for a product, read the search results, open one product, check its price, and try adding it to the cart.

## What is in the folder

`Test_Case_1.js` is the iPhone test case.

`Test_Case_2.js` is the Samsung test case.

There are also a few `.md` files in the folder:

- `product.md`
- `price.md`
- `add_to_cart.md`

Both scripts follow the same idea. The only real difference is the default product they search for.

- `Test_Case_1.js` starts with `Iphone`
- `Test_Case_2.js` starts with `Samsung galaxy`

## About the .md files

The `.md` files are not part of the main automation itself. They are mainly there as reference files.

I used them to save snippets and notes while debugging different parts of the Amazon flow. In simple terms, they helped me understand what Amazon was rendering on the page when something was not working as expected.

Here is what they are used for:

- `product.md`
  This was used to store product/search-result related HTML so I could inspect things like product links, titles, and result structure.

- `price.md`
  This was used to look at the pricing section HTML on the product page and understand which selectors were reliable for reading the price.

- `add_to_cart.md`
  This was used to inspect the add-to-cart button structure and understand why the cart action was failing at one point.

So basically, those files are more like working notes or debugging references. They are useful for understanding how the script was built and fixed, but they are not required to run the test cases.

## How the scripts work

The flow is pretty simple.

First, the script opens Amazon and searches for the product. After that, it reads the first few results from the page and prints useful details like the title, price, rating, and URL.

Once the results are collected, the script picks a target row, opens that product page, and reads the product title and price again from the actual product page.

If Amazon shows different buying options, the script tries to switch to the `Without Exchange` option first. After that, it looks for the visible `Add to cart` button and submits it.

One small thing I had to handle carefully was the cart button. Amazon sometimes shows more than one button in the page source, and not all of them are actually usable. Because of that, the script checks for the visible active one instead of just clicking the first match.

## How to run it

Install dependencies first:

```powershell
npm install
```

Then run either file:

```powershell
node Test_Case_1.js
```

```powershell
node Test_Case_2.js
```

## If you want to pass your own values

You can also pass arguments manually while running the script:

```powershell
node Test_Case_1.js "iphone" 5 5
```

In this example:

- `iphone` is the search keyword
- `5` is the row number to open
- the last `5` is how many search results to print

## Headless mode

If you do not want the browser window to open, you can run it in headless mode like this:

```powershell
$env:AMAZON_HEADLESS='true'; node Test_Case_1.js
```

and similarly for the second script:

```powershell
$env:AMAZON_HEADLESS='true'; node Test_Case_2.js
```

## Heads up

The original task mentioned `amazon.com`, but the version I was able to get working properly here uses `amazon.in`.

I did try working with `amazon.com`, but I ran into issues during testing. The overall logic stayed the same, but the page flow and element handling were not as reliable in my setup.

So to keep the project stable and demo-ready, I finished and tested the scripts on `amazon.in`, where the search flow, product page, price reading, and add-to-cart step were working properly.

If needed, the same approach can still be adapted for `amazon.com`, but it would likely need a few changes in selectors or flow handling.

## Final note

This project works for the current page structure I tested on. Since Amazon changes its layout from time to time, some selectors may need to be updated later if the site changes.
