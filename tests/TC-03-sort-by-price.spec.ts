import { test } from "@playwright/test";
import { SortPage } from ".././Page/TC-03-sort-by-price";

test("Sort-by-price Low-High", async({page}) => {
  let sortPage: SortPage;
   sortPage = new SortPage(page);
    await sortPage.goto();
    await sortPage.sortBy("Price (Low - High)");
    await sortPage.expectPricesSorted("asc");
  });
