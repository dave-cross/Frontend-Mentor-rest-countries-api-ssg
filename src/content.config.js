import { defineCollection } from "astro:content";

const countries = defineCollection({
  loader: async () => {
    const result = await fetch(
      "https://restcountries.com/v3.1/all?fields=flags,name,cca2,cca3,population,region,capital"
    );

    if (!result.ok) {
      console.error(result);
    }

    const countries = await result.json();

    return countries.map((country) => {
      return {
        id: country.cca2.toLowerCase(),
        ...country,
      };
    });
  },
});

export const collections = { countries };
