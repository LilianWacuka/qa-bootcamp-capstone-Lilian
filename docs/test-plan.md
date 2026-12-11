## Scope:
1. **Search matching:** product name searches return every matching product, whether the shopper types capitals, small letters, or a partial name (for example "HAMMER", "hammer", "hamm").
2. **No-match handling:** a search with no results shows a clear, helpful message (such as "No products found") and not a blank page.
3. **Price sorting:** sorting by price from low to high lists the cheapest product first, and each following price is equal or higher.
4. **Search and sort together:** sorting is applied to the search results the shopper is viewing.

## Exclusions:

1. Sorting resets when the shopper changes a filter- it can only be tested once search, price sort, and the filter each work on their own. If the sort is already broken, a reset failure can't be told apart from the original bug, so the result tells you nothing.
2. The sort, filter, and search don't work together (for example, the filter is dropped when sorting). Its pass-or-fail outcome depends on three features being stable, so running it first would produce failures whose cause can't be traced.
3. The searched products include out-of-stock products. The product owner does not specify whether these products should appear.

## Assumptions
1. If the shopper searches the name by term, should the page results only show the products available or even out-of-stock products?
2. The Products with codes and no names, how will the shopper knows if it's the correct product?
3. Does all the three features work together, search, filter by category and sort by price? Answered by the product owner.

## Ranked risks

| Risk | Likelihood | Impact | Why | Test Idea |
| --- | --- | --- | --- | --- |
| Search misses products that exist because of case or partial words | Medium | High | The shopper may think the item is unavailable. | Search using capitals, lowercase, and a partial name such as "hamm". |
| A search with no matches shows a blank page instead of a helpful message | Medium | High | The shopper cannot tell whether the search failed or no product exists. | Search for a product with no matches and verify that a helpful response message appears. |
| Price sort puts items in the wrong order, so the cheapest are not first | Medium | High | A shopper on a budget may miss products within their price range. | Sort prices from low to high and verify that the cheapest product appears first and prices remain in ascending order. |
| Sorting resets when the shopper changes a filter | Medium | Medium | The shopper may need to repeat sorting and may lose their place. | Apply sorting, then change a filter, and verify that the selected sort order remains consistent. |
| Sort, filter, and search do not work together, such as when filtering is dropped during sorting | Low | Medium | The shopper may become confused and take longer to locate a product. | Search for a product, apply a filter, and sort the results; verify that search, filter, and sort criteria remain applied. |
| Search results include out-of-stock products | Low | Medium | The shopper may try to purchase a product that is unavailable. | Confirm the product owner's requirement, then verify whether out-of-stock products appear or are excluded in search results. |

## Scenarios

| ID | Scenario | Steps | Expected result | Source of expected result | UI / API | Automate? | Execution status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 | Search ignores upper and lower case | 1. Send GET /products/search?q=HAMMER. 2. Send GET /products/search?q=hammer. | Both return 200 and the same list of products | API Documentation: search is on the `name` column. The API documentation accepts any case | API | Yes: repeatable, high risk | Automated |
| TC-02 | Search matches a partial name | Search for "hamm" | Products with "hammer" in the name are returned | API documentation shows partial match is supported. ![Playwrightsearchresults](/docs/TC-02%20results.png)  | API | Yes | By hand |
| TC-03 | Price sort low to high | 1. Sort button is visible. 2. Sort by price, low to high. | The cheapest product is first | Requirement: shoppers can sort from cheapest to highest | UI | Yes: core feature | Automated |
| TC-04 | Price sort high to low | 1. Sort button is visible. 2. Sort by price, high to low. | The most expensive product is first| Requirement: shoppers can sort from highest to cheapest | UI | Yes | Automated |
| TC-05 | No-match search shows a message | 1. Visit the store URL: `https://practicesoftwaretesting.com/ `2. The search button is visible, fill in zhammer. | A "There are no products found." message is shown, not a blank page. | Live test shows "There are no products found." Product owner| UI | Yes.| By hand |
| TC-06 | No-match search returns an empty result | Send GET /products/search?q="woodenstick" | 200 with an empty list, no error | API Documentation returns an empty list (Product owner to confirm still)| API | Yes | Automated |
| TC-07 | Sort stays on the next page | 1. Search a term with several pages. 2. Sort price low to high. 3. Go to page 2. | Page 2 continues the same order, and its first price is not lower than the last price on page 1 | Requirement: sort applies to all results | UI. The results ![Playwrightsort](/docs/TC-07%20page%201.png) ![Playwrightsearchsort](/docs/TC-07%20page2.png)  | Yes | By hand |
| TC-08 | Search, filter, and sort work together | 1. Search "hammer". 2. Apply a filter. 3. Sort by price. | All three stay applied and the list is correct | Requirement: combined use (rule to confirm) | UI | Later: manual first, I will automate once the features are stable | Skipped |
| TC-09 | Out-of-stock products are handled | Search a product that is out of stock | It is hidden, or shown with the quantity control disabled | Assumption pending product owner decision | UI | No, not yet: no confirmed expected result | Skipped |
## Test Data And Enviroment
1. TC-01 Search ignores upper case and lowercase. Products named "Hammer", "hammer", "HAMMER" variants (or one product searched in 3 cases) API endpoint: https://api.practicesoftwaretesting.com, Chrome/Playwright test setup
2. TC-02 | Search matches a partial name. Test data: "hamm" seeded data. Enviroment: API endpoint: https://api.practicesoftwaretesting.com, Chrome/Playwright test setup
3.  TC-03 and TC-04. Test data will use seeded data. Enviroment: Practice Software Testing website, Chrome browser
3. TC-05 | No-match search shows a message. test data, will check the catalogue to verify no product named Bosch drill. I will use Practice Software Testing website, Chrome browser.
4. TC-06. No-match search returns an empty result. test data woodenstick. Enviroment: API endpoint: https://api.practicesoftwaretesting.com, Chrome/Playwright test setup.
5.
6. TC-07 I will uses seeded data. Enviroment: Test,Practice Software Testing website, Chrome browser
7. TC-08- I will use seeded data. Enviroment: Test,Practice Software Testing website, Chrome browser
8. TC-09- I will use seeded data. Enviroment: Test,Practice Software Testing website, Chrome browser(It's an assumption).

## Negative, Positive And Boundry:
1. TC-01 positive: The search results shows the product no matter the case used. Negative: Misspelt word `hammr` returns no results


## Test data

| Test ID | Positive | Negative | Boundary |
| --- | --- | --- | --- |
| TC-01 | `HAMMER` and `hammer` return the same list of hammer products | `hammr` returns no hammer products. A missing field on API `q` returns a 4xx error, not a 500 | Mixed case HaMmEr. One letter h. Spaces before or after the word (hammer). A very long q (300+ characters) causes no crash.
| TC-02 | `hamm` returns products with "hammer" in the name | `zzhamm` returns an empty list | `h` (shortest term)`ha``hammer` (full word) |
| TC-03 | Sort from low-high: cheapest first. | The list is not in descending order`9.99` is not sorted after `100.00` (text sorting)
| TC-04 | Sort form high-low: most expensive first| The list is not in ascending order`100.00` is not sorted after `9.99`
| TC-05 | `bosch drill` shows "There are no products found." | `hammer` must not show the no-products message | Empty search box.Special characters `@#$%`.Very long text |
| TC-06 | `q=woodenstick` returns 200 with an empty list | No `q` returns a 4xx error | `q=` (empty value) | 
| TC-07 | Sort low to high, go to page 2: the order continues from page 1 | `page=999`, `page=0`, `page=-1` rests the sorting |
| TC-08 | Search `hammer`, apply a filter, sort by price: all three stay applied | A filter that matches no hammers shows the no-products message, and sorting causes no error | A filter that leaves exactly 1 product.Price range where min equals max.Price range where min is higher than max |
| TC-09 | An out-of-stock product is hidden or has its quantity control disabled | An in-stock product is not marked out of stock and can still be ordered | Stock of 1 vs 0.A product that reaches 0 after an order |


# Release Criteria – Product Search and Sorting

### SHIP
- All critical search and sorting tests pass.
- Search works regardless of letter case.
- Partial search and no-result handling work correctly.
- Price sorting works in both directions.
- Pagination maintains the correct sorting order.
- No critical or high-severity defects remain.

### HOLD
- Critical search or sorting functionality is broken.
- Search returns incorrect products.
- Pagination displays products in an incorrect order.
- Critical defects remain unresolved.

### SHIP WITH KNOWN RISKS
- Core search and sorting functionality works.
- Minor defects remain but do not prevent normal shopping.
- Combined search, filtering and sorting may have minor issues.
- Out-of-stock handling has an unresolved requirement.
- Remaining risks are documented and accepted by the responsible stakeholders.

## Test Run By Hand
1. TC-07 Sort remains the same on all pages: test data: sort price 9Low-High
 output shows products are sorted from low-high, starting with the cheapest product. I will define it as a pass. Atteched is the evidence.
 ## Screenshot
 ![Playwrightsort](/docs/TC-07%20page%201.png) 
 ![Playwrightsort](/docs/TC-07%20page2.png) 
 2. TC-02 Search matches a prtial name: test data: hamm
 The test passed, the output on UI shows all products with the name hammer. Attached is the evidence. 
 ![Plawrightpartialsearch](/docs/TC-02%20results.png)
 3. TC-05 No-match search shows a message 
 ![Playwrightsearchresults](/docs/TC-05%20Results.png)