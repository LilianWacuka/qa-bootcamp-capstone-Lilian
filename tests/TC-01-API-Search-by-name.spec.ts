import { test, expect } from "@playwright/test";

const API = "https://api.practicesoftwaretesting.com";

type RequestLike = {
  get(url: string, options?: { params?: Record<string, string> },): 
   Promise<{ status(): number; json(): Promise<any> }>;
};

async function searchNames(request: RequestLike, term: string) {
  const response = await request.get(`${API}/products/search`, {
    params: { q: term },
  });
  expect(response.status()).toBe(200);

  const body = await response.json();
  return body.data.map((product: { name: string }) => product.name).sort();
}

test("is not case sensitive", async ({ request }) => {
  const lower = await searchNames(request, "pliers");

  expect(lower.length).toBeGreaterThan(0);
  expect(await searchNames(request, "PLIERS")).toEqual(lower);
  expect(await searchNames(request, "PlIeRs")).toEqual(lower);
});

test("every result name contains the search term", async ({ request }) => {
  const names = await searchNames(request, "PLIERS");

  for (const name of names) {
    expect(name.toLowerCase()).toContain("pliers");
  }
});
