import { test, expect, type APIRequestContext, request } from "@playwright/test";

const API = "https://api.practicesoftwaretesting.com";
async function searchNames(request: APIRequestContext, term: string) {
  const response = await request.get(`${API}/products/search`, {
    params: { q: term },
  });
  console.log(response.status(), await response.json());
  expect(response.status()).toBe(200);

  const body = await response.json();
  return body.data.map((product: { name: string }) => product.name).sort();
}
test("Search with no match returns an empty list with a 200 response", async({ request })=>{
    const names = await searchNames(request, "woodenstick");
    expect(names).toEqual([])
});