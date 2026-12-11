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

async function getProductName(request: APIRequestContext, index: number) {
  const response = await request.get(`${API}/products`);
  expect(response.status()).toBe(200);

  const body = await response.json();
  return body.data[index].name as string;
}

for (const index of [0, 1, 2]) {
  test(`search is not case sensitive (product #${index + 1})`, async ({
    request,
  }) => {
    const name = await getProductName(request, index);
    const original = await searchNames(request, name);

    expect(original).toContain(name);
    expect(await searchNames(request, name.toUpperCase())).toEqual(original);
    expect(await searchNames(request, name.toLowerCase())).toEqual(original);
    console.log("Product names:", original);
  });
}
test("every result name contains the search term", async ({ request }) => {
  const names = await searchNames(request, "PLIERS");

  for (const name of names) {
    expect(name.toLowerCase()).toContain("pliers");
    console.log("searchNames");
  }
});


