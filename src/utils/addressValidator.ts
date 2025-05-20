// export const validateAddressWithAPI = async (address: string): Promise<boolean> => {
//     try {
//       const response = await fetch(
//         `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(address)}&key=${process.env.NEXT_PUBLIC_OPENCAGE_API_KEY}`
//       );
//       const data = await response.json();
//       return data?.results?.length > 0;
//     } catch (error) {
//       console.error("API validation failed", error);
//       return false;
//     }
//   };
  