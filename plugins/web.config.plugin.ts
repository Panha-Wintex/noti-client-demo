// import { getConfigService } from "~/services/default/get.config.service";

// export default defineNuxtPlugin(async (nuxtApp) => {
//   try {
//     const config = await getConfigService();

//     // Check if config was loaded successfully
//     if (config.data) {
//       return {
//         provide: { webConfig: config.data },
//       };
//     } else {
//       // Provide a fallback config to prevent app crashes
//       console.warn("Failed to load web config, using fallback");
//       return {
//         provide: {
//           webConfig: {
//             brand_key: "",
//             site_country: "",
//             logo: { light: "", dark: "" },
//             name: "SMS2FLY",
//             favicon: "",
//             vat: { tax_number: "", display: "", value: 0 },
//             banner: [],
//           },
//         },
//       };
//     }
//   } catch (error) {
//     console.error("Error loading web config:", error);
//     // Provide a fallback config to prevent app crashes
//     return {
//       provide: {
//         webConfig: {
//           brand_key: "",
//           site_country: "",
//           logo: { light: "", dark: "" },
//           name: "SMS2FLY",
//           favicon: "",
//           vat: { tax_number: "", display: "", value: 0 },
//           banner: [],
//         },
//       },
//     };
//   }
// });
