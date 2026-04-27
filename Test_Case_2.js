const puppeteer = require("puppeteer");

const BASE_URL = "https://www.amazon.in";
const CURRENCY_SYMBOL = "\u20B9";

// Config
const SEARCH_KEYWORD = process.argv[2] || "Samsung galaxy";
const TARGET_ROW = toPositiveInt(process.argv[3], 5);
const ROWS_TO_PRINT = Math.max(toPositiveInt(process.argv[4], TARGET_ROW), TARGET_ROW);
const HEADLESS = process.env.AMAZON_HEADLESS === "true" ? "new" : false;

function toPositiveInt(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizePriceText(priceText) {
  if (!priceText) {
    return "Price not found";
  }

  const numeric = priceText.replace(/[^0-9.,]/g, "").trim();
  return numeric ? `${CURRENCY_SYMBOL}${numeric}` : "Price not found";
}

async function clickVisibleAddToCart(page) {
  const result = await page.evaluate(() => {
    const isVisible = (element) => {
      const rect = element.getBoundingClientRect();
      const style = window.getComputedStyle(element);
      return (
        rect.width > 0 &&
        rect.height > 0 &&
        style.display !== "none" &&
        style.visibility !== "hidden"
      );
    };

    const selectors = [
      "#add-to-cart-button",
      'input[name="submit.add-to-cart"]',
      'button[name="submit.add-to-cart"]',
      '#submit\\.add-to-cart input',
      '#submit\\.add-to-cart .a-button-input',
    ];

    const candidates = selectors.flatMap((selector) =>
      Array.from(document.querySelectorAll(selector))
    );

    const target = candidates.find(
      (element) => isVisible(element) && !element.disabled
    );

    if (!target) {
      return null;
    }

    target.scrollIntoView({
      block: "center",
      inline: "center",
      behavior: "instant",
    });

    if (target.form?.requestSubmit) {
      target.form.requestSubmit(target);
    } else {
      target.click();
    }

    return {
      id: target.id || null,
      name: target.name || null,
      value: target.value || null,
      formAction: target.form?.action || null,
    };
  });

  return result;
}

(async () => {
  const browser = await puppeteer.launch({
    headless: HEADLESS,
    defaultViewport: null,
    args: ["--start-maximized"],
  });

  try {
    const page = await browser.newPage();

    await page.setUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) " +
        "AppleWebKit/537.36 (KHTML, like Gecko) " +
        "Chrome/124.0.0.0 Safari/537.36"
    );
    await page.setExtraHTTPHeaders({
      "accept-language": "en-IN,en;q=0.9",
    });

    const searchUrl = `${BASE_URL}/s?k=${encodeURIComponent(SEARCH_KEYWORD)}`;
    console.log(`\nNavigating to: ${searchUrl}\n`);

    await page.goto(searchUrl, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await sleep(2000);

    await page.waitForSelector('[data-component-type="s-search-result"]', {
      timeout: 15000,
    });

    const results = await page.evaluate(
      ({ maxRows, baseUrl, currencySymbol }) => {
        const productPathPattern = /\/(?:dp|gp\/product)\/[A-Z0-9]{10}/i;

        const cleanText = (value) =>
          value ? value.replace(/\s+/g, " ").trim() : "N/A";

        const pickFirstText = (card, selectors) => {
          for (const selector of selectors) {
            const text = card.querySelector(selector)?.innerText;
            if (text && text.trim()) {
              return cleanText(text);
            }
          }
          return "N/A";
        };

        const makeAbsolute = (value) => {
          try {
            return new URL(value, baseUrl).toString();
          } catch {
            return null;
          }
        };

        const extractProductUrl = (card) => {
          const links = Array.from(card.querySelectorAll("a[href]"));

          for (const link of links) {
            const href = link.getAttribute("href");
            if (!href) {
              continue;
            }

            const absoluteHref = makeAbsolute(href);
            const candidates = [absoluteHref, href];

            if (absoluteHref) {
              try {
                const parsedUrl = new URL(absoluteHref);
                const encodedUrl = parsedUrl.searchParams.get("url");
                if (encodedUrl) {
                  candidates.unshift(encodedUrl, decodeURIComponent(encodedUrl));
                }
              } catch {
                // Ignore invalid candidate URLs and continue.
              }
            }

            for (const candidate of candidates) {
              const absoluteCandidate = makeAbsolute(candidate);
              if (!absoluteCandidate) {
                continue;
              }

              try {
                const parsedCandidate = new URL(absoluteCandidate);
                const pathname = decodeURIComponent(parsedCandidate.pathname);

                if (productPathPattern.test(pathname)) {
                  return absoluteCandidate;
                }
              } catch {
                // Ignore invalid candidate URLs and continue.
              }
            }
          }

          return "N/A";
        };

        const cards = Array.from(
          document.querySelectorAll('[data-component-type="s-search-result"]')
        ).slice(0, maxRows);

        return cards.map((card, index) => {
          const title = pickFirstText(card, [
            '[data-cy="title-recipe"] a h2 span',
            "a h2 span",
            "h2 a span",
            "h2 span",
            ".a-size-medium",
            ".a-text-normal span",
          ]);

          const priceText = cleanText(
            card.querySelector(".a-price .a-offscreen")?.innerText
          );
          const wholeText = cleanText(card.querySelector(".a-price-whole")?.innerText);
          const fractionText = cleanText(
            card.querySelector(".a-price-fraction")?.innerText
          );

          const price =
            priceText !== "N/A"
              ? priceText
              : wholeText !== "N/A"
                ? `${currencySymbol}${wholeText.replace(/[^0-9]/g, "")}${
                    fractionText !== "N/A"
                      ? `.${fractionText.replace(/[^0-9]/g, "")}`
                      : ""
                  }`
                : "N/A";

          const rating = cleanText(card.querySelector(".a-icon-alt")?.innerText);
          const url = extractProductUrl(card);

          return {
            row: index + 1,
            title,
            price,
            rating,
            url,
          };
        });
      },
      {
        maxRows: ROWS_TO_PRINT,
        baseUrl: BASE_URL,
        currencySymbol: CURRENCY_SYMBOL,
      }
    );

    console.log(`\nFirst ${ROWS_TO_PRINT} search results for "${SEARCH_KEYWORD}":\n`);
    console.log("-".repeat(80));
    results.forEach(({ row, title, price, rating, url }) => {
      console.log(`Row ${row}`);
      console.log(`  Title  : ${title}`);
      console.log(`  Price  : ${price}`);
      console.log(`  Rating : ${rating}`);
      console.log(`  URL    : ${url}`);
      console.log("-".repeat(80));
    });

    const targetResult = results.find((result) => result.row === TARGET_ROW);
    const fallbackResult = results.find((result) => result.url !== "N/A");
    const selectedResult =
      targetResult && targetResult.url !== "N/A" ? targetResult : fallbackResult;

    if (!selectedResult) {
      throw new Error("Could not find a valid product link in the collected rows.");
    }

    if (!targetResult) {
      console.warn(
        `Requested row ${TARGET_ROW} is outside the first ${ROWS_TO_PRINT} results.`
      );
    } else if (targetResult.url === "N/A") {
      console.warn(
        `Row ${TARGET_ROW} did not expose a usable product URL. Falling back to row ${selectedResult.row}.`
      );
    }

    console.log(`\nOpening row ${selectedResult.row}: ${selectedResult.url}\n`);
    await page.goto(selectedResult.url, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });

    await page.waitForSelector("#productTitle, h1 span", {
      timeout: 15000,
    });
    await sleep(2000);

    const productPage = await page.evaluate(() => {
      const pickText = (selectors) => {
        for (const selector of selectors) {
          const text = document.querySelector(selector)?.innerText;
          if (text && text.trim()) {
            return text.trim();
          }
        }
        return null;
      };

      const title =
        pickText(["#productTitle", "h1 span"]) || "Title not found";

      const price =
        pickText([
          "#corePriceDisplay_desktop_feature_div .a-price .a-offscreen",
          ".priceToPay .a-offscreen",
          "#tp_price_block_total_price_ww .a-offscreen",
          "#priceblock_ourprice",
          "#priceblock_dealprice",
          ".apexPriceToPay .a-offscreen",
          ".a-price.reinventPricePriceToPayMargin .a-offscreen",
        ]) || "Price not found";

      return { title, price };
    });

    console.log(`Product            : ${productPage.title}`);
    console.log(`Product page price : ${normalizePriceText(productPage.price)}\n`);

    await page.evaluate(() => {
      const candidates = Array.from(
        document.querySelectorAll(
          '[data-a-accordion-row-name], .a-accordion-row, [role="button"]'
        )
      );
      const withoutExchange = candidates.find((element) =>
        /without exchange/i.test(element.textContent || "")
      );
      withoutExchange?.click();
    });
    await sleep(1000);

    const clickTarget = await clickVisibleAddToCart(page);

    if (!clickTarget) {
      console.warn("Could not find an Add-to-Cart button.");
    } else {
      console.log(
        `Clicked Add to Cart using ${clickTarget.id || clickTarget.name || "visible add-to-cart control"}`
      );
      if (clickTarget.formAction) {
        console.log(`Submitted form action: ${clickTarget.formAction}`);
      }

      await Promise.race([
        page.waitForNavigation({
          waitUntil: "domcontentloaded",
          timeout: 15000,
        }).catch(() => null),
        page.waitForSelector(
          "#huc-v2-order-row-confirm-text, .a-alert-success span, #attachDisplayAddBaseAlert, #sw-atc-confirmation",
          { timeout: 15000 }
        ).catch(() => null),
      ]);
      await sleep(2000);

      const confirmation = await page.evaluate(() => {
        const selectors = [
          "#huc-v2-order-row-confirm-text",
          ".a-alert-success span",
          "#attachDisplayAddBaseAlert",
          "#sw-atc-confirmation",
        ];

        for (const selector of selectors) {
          const text = document.querySelector(selector)?.innerText;
          if (text && text.trim()) {
            return text.trim();
          }
        }

        return null;
      });

      if (confirmation) {
        console.log(`Cart confirmation: ${confirmation}`);
      } else if (page.url().includes("/cart/")) {
        console.log(`Cart opened successfully: ${page.url()}`);
      } else {
        console.log("Add to cart was submitted, but Amazon did not expose a confirmation message.");
      }
    }

    console.log("\nScript finished.\n");
  } catch (error) {
    console.error(`Script failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    if (HEADLESS !== false) {
      await browser.close();
    }
  }
})();
