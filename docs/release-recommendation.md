## Recommendation

**Ship with known risks:  the hammer
    ismatch investigated before or soon after release.
    Ship search and price sorting, with**

### Evidence
1. Search ignores letter case (TC-01) `pass` and handles no-match on the API (TC-06).
![PlaywrightTC-01](/docs/TC-01.png) ![PlaywrightTC-06](/docs/TC-06.png) `pass` 
2. Partial search "hamm" shows all hammer products on the UI (TC-02, passed by hand).
      ![PlaywrightTC-02](/docs/TC-02%20results.png) `pass` 
3.  Price sort works low-high and high-low (TC-03, TC-04), `pass` 
 ![PlaywrightTC-03](/docs/TC03%20sort%20from%20low%20-high.png)  ![PlaywrightTC-04](/docs/TC-04%20Sort%20from%20High-low.png)
4. Sort by order carries from page 1 to page 2 (TC-07, passed by hand).![PlaywrightTC-07](/docs/TC-07%20page%201.png)
       ![PlaywrightTC-07](/docs/TC-07%20page2.png) `pass` 
5. No-match search shows a message UI (TC-05) `pass` passed by hand ![PlaywrightTC-05](/docs/TC-05%20Results.png).

### Biggest risk that remains
Searching "hammer" returns 6 products from the API but 7 on the UI. This is
the highest-impact risk in the plan (a shopper may think a product doesn't
exist), and it has now been observed. I don't yet know which side is correct,
which product is missing, or whether other search terms are affected. On the UI ![PlaywrightSearchuidifferences](/docs/hammer%20ui.png) API Evidence `https://api.practicesoftwaretesting.com/products/search?q=hammer&page=1`

### Other known risks
- Out-of-stock products: the product owner hasn't decided whether they should
  appear (TC-09 skipped).
- Products with code-only names show the same image and are out of stock; the
  product owner hasn't confirmed this.
- Search, filter and sort together (TC-08) was not tested.

### What would change my mind
- **To a clean Ship:** the developer explains or fixes the 6 vs 7 difference
  and a rerun shows matching results, and the product owner confirms the
  no-match and out-of-stock behavior.