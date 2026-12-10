import { test } from "@playwright/test";
import { SortPage } from ".././Page/TC-03-sort-by-price";

test("sorts price from high to low",async ({page}) => {
  let sortPage: SortPage;
  sortPage = new SortPage(page);
  await sortPage.goto();
  await sortPage.sortBy("Price (High - Low)");
  await sortPage.expectPricesSorted("desc");
});
