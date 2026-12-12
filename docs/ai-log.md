## promt used
1. This is my recommendation concerning the tests. Ship the feature if all test cases pass; the search is not case-sensitive, and the search name contains all products with the term. Sorting by price from low-to-high and high-to-low returns the first product as the cheapest and the highest, respectively.
The risk case you should know is that the API search for Hammer returns 6 products, and the UI returns 7 products.
Kindly confirm which the correct product list to use the API or the UI list.
Suggestion I accepted: The recommendation should not be conditional. "Ship if all test cases passed" makes the reader work out whether they did. State the decision directly.
What it missed: It confused the difference between ship with known risks and ship. 
2. Using this Java code snippet, explain what
 `.body("total", greaterThan(0))` checks and what the string `"total" `refers to.
 This prompt was a task to compare the AI response and the actual response from `https://api.practicesoftwaretesting.com/products`. 
 Ai response: .body("total", greaterThan(0)) checks that the total field in the JSON response has a value greater than 0, using Hamcrest's greaterThan matcher, so an empty product list would fail the test. The API responds a total fied with a value of 50. The response match the API response. The field must have a value, should not be empty.

 3. Review this code and identify or spot the error. When run, here is the output. Also, here are my findings about the code. Suggest other test problem that could case an error.
 ## Findings
    1. The problem is in line 43, caused by an expectation failure. 
      JSONPath total doesn't match. Expected: 50; Actual: 12. The total is hardcoded. I would rate it as a High. This is because if the catalogue changes, the test fails.
    2. In the test for categories, it accepts 404 and 500 as status codes. This should not be allowed, as the status codes are errors. It should only accept 200. I would rate this as high. Accepting `404` and `500` means the test can't fail on a broken endpoint.
    3. `test3` depends on `test2`. It is shown in `firstProductId`. It matters because if `test3` runs first or alone, the id is `null` and it requests `/products/null`. It passed this run only because the order happened to work. The output doesn’t show this as a failure, so nothing flags this failure. I would rate this as High.![Java](/docs/Output.png)

  ```java
    package io.tana.bootcamp.api;

    import static io.restassured.RestAssured.given;
    import static org.hamcrest.Matchers.*;

    import java.util.ArrayList;
    import java.util.List;
    import org.junit.jupiter.api.Test;

    public class LegacyToolshopApiTest {

    static String firstProductId;

     @Test
    void test1() {
        given()
            .when().get("https://api.practicesoftwaretesting.com/products")
            .then().statusCode(200);
    }

    @Test
    void test2() {
        firstProductId = given()
            .when().get("https://api.practicesoftwaretesting.com/products")
            .then().statusCode(200)
            .extract().path("data[0].id");
    }

    @Test
    void test3() {
        given()
            .when().get("https://api.practicesoftwaretesting.com/products/" + firstProductId)
            .then().statusCode(200)
            .body("id", equalTo(firstProductId));
    }

    @Test
    void productCount() throws Exception {
        Thread.sleep(3000);
        given()
            .when().get("https://api.practicesoftwaretesting.com/products")
            .then().statusCode(200)
            .body("total", equalTo(12));
    }

    @Test
    void brandsWork() {
        given()
            .when().get("https://api.practicesoftwaretesting.com/brands")
            .then().body(notNullValue());
    }

    @Test
    void categories() {
        List<String> names = new ArrayList<>();
        given()
            .when().get("https://api.practicesoftwaretesting.com/categories")
            .then().statusCode(anyOf(is(200), is(404), is(500)));
    }

    // @Test
    // void searchWorks() {
    //     given().queryParam("q", "hammer")
    //         .when().get("https://api.practicesoftwaretesting.com/products/search")
    //         .then().statusCode(200);
    // }
}
```
What I accepted: test1 has no body, and if the wrong body is passed, it can fail. It only checks the status code. I would rate this medium. This duplicates test2. The 3 seconds is not a fixed wait; it’s a sleep wait
What I flagged:  categories the names list is never used, so the ArrayList and List imports are unused too. This doesn’t affect the test output. As the first test returns all the products with their IDs.