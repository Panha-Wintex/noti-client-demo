// import { getCountryService } from "~/services/country/get.country.service";

// export default defineNuxtPlugin(async (nuxtApp) => {
//   try {
//     const { $webConfig } = useNuxtApp();

//     const response = await getCountryService({
//       query: {
//         brand_key: ($webConfig as any)?.brand_key as string,
//         order: "name",
//         sort: "asc",
//         limit: 400,
//         page: 1,
//       },
//     });

//     // Check if the response is successful
//     if (response.status === "success" && response.data) {
//       return {
//         provide: { countries: response.data.items },
//       };
//     } else {
//       console.warn("Failed to load countries:", response.message);
//       return {
//         provide: { countries: [] },
//       };
//     }
//   } catch (error) {
//     console.error("Country plugin error:", error);
//     // Provide empty array as fallback to prevent app crash
//     return {
//       provide: { countries: [] },
//     };
//   }
// });
