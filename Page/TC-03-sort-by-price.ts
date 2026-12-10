import { Locator, Page, expect } from "@playwright/test";

export class SortPage {
  readonly page: Page;
  readonly sortDropdown: Locator;
//   readonly sortValue: Locator;
  readonly productPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sortDropdown = page.getByRole("combobox", { name: "sort" });
    this.productPrices = page.locator('[data-test="product-price"]');
  }

  async goto() {
    await this.page.goto("https://practicesoftwaretesting.com");
    await expect(this.productPrices.first()).toBeVisible();
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption({ label: option });
  }

  async prices(): Promise<number[]> {
    const texts = await this.productPrices.allTextContents();
    return texts.map((text) => Number(text.replace(/[^0-9.]/g, "")));
  }

  async expectPricesSorted(order: "asc" | "desc") {
    await expect
      .poll(async () => {
        const prices = await this.prices();
        const sorted = [...prices].sort((a, b) =>
          order === "asc" ? a - b : b - a,
        );
        return prices.length > 0 && prices.join() === sorted.join();
      })
      .toBe(true);
  }
}

// import {Locator, expect, Page } from "@playwright/test";
// export class sortPage {
//   readonly page: Page;
//   readonly sortDropdown: Locator;
//   readonly productPrices: Locator;

//   constructor(page: Page) {
//     this.page = page;
//     this.sortDropdown = page.getByRole("combobox", { name: "sort" });
//     this.productPrices = page.locator('[data-test="sort"]');
//   }

//   async goto() {
//     await this.page.goto("https://practicesoftwaretesting.com/");
//   }
//   async sortBy(option: string) {
//     await this.sortDropdown.selectOption({ label: option });
//   }
//   async prices(): Promise<number[]> {
//     const price = await this.productPrices.allTextContents();
//     const price.map((text))=> Number(Text.replace(/[^0-9.]/g,))
//   }
// }
