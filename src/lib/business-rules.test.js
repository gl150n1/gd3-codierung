import { describe, expect, test } from "bun:test";
import { businessAddress, mobileServicePolicy, googleMapsReviewsUrl } from "./business-profile.ts";
import { VEHICLE_DATA } from "./vehicles.ts";
import { dict } from "./i18n.ts";

describe("GD3 business rules", () => {
  test("customer reviews use the Google Maps listing supplied by the owner", () => {
    expect(googleMapsReviewsUrl).toBe("https://maps.app.goo.gl/YsCLTxZCHw79fgZ88");
  });

  test("the business location is 12159 Berlin", () => {
    expect(businessAddress.postalCode).toBe("12159");
    expect(businessAddress.addressLocality).toBe("Berlin");
    expect(businessAddress.addressCountry).toBe("DE");
  });

  test("mobile service covers Berlin and surroundings with travel costs on request", () => {
    expect(mobileServicePolicy.city).toBe("Berlin");
    expect(mobileServicePolicy.includesSurroundings).toBe(true);
    expect(mobileServicePolicy.travelCosts).toBe("on-request");
  });

  test("BMW coding selection includes F and G series but not U series", () => {
    expect(VEHICLE_DATA.BMW).toContain("3er (F30 / F31 / F34 / G20 / G21)");
    expect(VEHICLE_DATA.BMW).toContain("X1 (F48)");
    expect(VEHICLE_DATA.BMW.some((model) => /U\d{2}/.test(model))).toBe(false);
  });

  test("existing eight VAG prices remain unchanged", () => {
    expect(dict.de.preise.products.map((product) => product.price)).toEqual([
      "20,00 €", "ab 25,00 €", "ab 30,00 €", "70,00 €",
      "ab 50,00 €", "20,00 €", "ab 30,00 €", "auf Anfrage",
    ]);
    expect(dict.en.preise.products.map((product) => product.price)).toEqual([
      "€20.00", "from €25.00", "from €30.00", "€70.00",
      "from €50.00", "€20.00", "from €30.00", "on request",
    ]);
  });
});
