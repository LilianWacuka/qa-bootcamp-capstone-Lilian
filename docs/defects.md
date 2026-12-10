## Defect: Hammer shows different results
- **Where:** `GET /products/search`
  The defect was found on the endpoint to search the product hammer. It returns 7 results while on the UI it returns 6. 

  - **Enviroment:** 
  - Browser: Chrome 
  - API: `https://api.practicesoftwaretesting.com`
  - Date: (server response time: Thu, 10 Dec 2026 13:34:22 GMT)

- **Steps to repeat:** 
  1. Send `GET https://api.practicesoftwaretesting.com/products/search?q=hammer`.
  2. Check the `total` field in the response [or the length of `data`]. It is 6.
  3. Open https://practicesoftwaretesting.com.
  4. Type `hammer` in the search box and press Search, with no filters applied.
  5. Count the products listed. There are 7.

- **Expected:** what should happen source: UI Results- The live site shows 7 results for hammer
- **Actual:** The API returns 6 products. `[Claw Hammer with Shock Reduction Grip]` appears in the UI but not in the API     response.
- **Evidence:** 
1. Here is the API response url: `https://api.practicesoftwaretesting.com/products/search?q=hammer&page=1`
2. UI Scrrenshot: ![Playwrightsearchresult](/docs/hammer%20ui.png)

- **Severity:** Medium. A product that exists on the site is missing from search results in the API, so anyone using the API gets incomplete data.