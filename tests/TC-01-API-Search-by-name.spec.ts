import { test, expect, APIRequestContext } from "@playwright/test";

const API = "https://api.practicesoftwaretesting.com";

async function searchNames(request: APIRequestContext, term: string) {
  const response = await request.get(`${API}/products/search`, {
    params: { q: term },
  });
  expect(response.status()).toBe(200);

  const body = await response.json();
  return body.data.map((product: { name: string }) => product.name).sort();
}

// Picks a real product name from the catalogue (index 0 = first product)
async function getProductName(request: APIRequestContext, index: number) {
  const response = await request.get(`${API}/products`);
  expect(response.status()).toBe(200);

  const body = await response.json();
  return body.data[index].name as string;
}

// Runs the same test for the 1st, 2nd and 3rd product
for (const index of [0, 1, 2]) {
  test(`search is not case sensitive (product #${index + 1})`, async ({
    request,
  }) => {
    const name = await getProductName(request, index);
    const original = await searchNames(request, name);

    expect(original).toContain(name);
    expect(await searchNames(request, name.toUpperCase())).toEqual(original);
    expect(await searchNames(request, name.toLowerCase())).toEqual(original);
  });
}
test("every result name contains the search term", async ({ request }) => {
  const names = await searchNames(request, "PLIERS");

  for (const name of names) {
    expect(name.toLowerCase()).toContain("pliers");
  }
});


