import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";

// export const fetchProductById = createAsyncThunk(
//   "products/fetchById",
//   async (id: number | string) => {
//     // Здесь должен быть запрос к бэкенду, пока мокаем
//     const allProducts = [...]; // импортируй или определи список продуктов
//     return allProducts.find(p => p.id === Number(id));
//   }
// );

export interface Review {
  rating: number;
  comment: string;
  userId?: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  additionalImages: string[];
  category?: string;
  reviews?: Review[];
}

interface ProductsState {
  products: Product[];
}

const initialState: ProductsState = {
  products: [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 299.99,
      image: "/images/pstzjnoxelm0rlqruxukz6hcuixfkji3.png",
      description: "High-quality wireless headphones with noise cancellation.",
      additionalImages: [
        "/images/pstzjnoxelm0rlqruxukz6hcuixfkji3.png",
        "/images/AirPodsPro.jpeg",
        "/images/AirPodrPro Charge.png",
        "/images/AirPodsProFull.jpeg",
      ],
    },
    {
      id: 2,
      name: "Smartwatch",
      price: 149.99,
      image: "/images/se44-midnight.jpg",
      description: "Track your fitness and stay connected on the go.",
      additionalImages: [
        "/images/se44-midnight.jpg",
        "/images/apple-watch-se-2022-40-mm-mnt73ll-a_kod_802923-v1.jpg",
        "/images/apple-watch-se-gps-44mm-midnight-aluminium-e5928-atsiliepimai_reference.webp",
        "/images/AppleWatchFull.webp",
      ],
    },
    {
      id: 3,
      name: "Iphone",
      price: 669.99,
      image: "/images/iPhone_16_Black_0-1000x1000.jpg",
      description: "Track your fitness and stay connected on the go.",
      additionalImages: [
        "/images/iPhone_16_Black_0-1000x1000.jpg",
        "/images/Apple_iPhone_16_Plus_black_back_side1.png",
        "/images/Iphone16Charger.jpeg",
        "/images/Iphone16s.webp",
      ],
    },
    {
      id: 4,
      name: "Ipad",
      price: 355.99,
      image: "/images/air-sg.jpg",
      description: "Track your fitness and stay connected on the go.",
      additionalImages: [
        "/images/air-sg.jpg",
        "/images/Ipad Air 5.jpeg",
        "/images/iPad_Air_Cellular_Space_Gray_PDP_Image_Position-7_5G__en-US.jpg.webp",
        "/images/apple-ipad-air-2024-space-grey-5-800x800.png",
      ],
    },
    {
      id: 5,
      name: "Macbook",
      price: 999.99,
      image: "/images/refurb-mba13-m3-midnight-202405.jpg",
      description: "Track your fitness and stay connected on the go.",
      additionalImages: [
        "/images/refurb-mba13-m3-midnight-202405.jpg",
        "/images/apple-macbook-air-13-m2-8jadrove-cpu-8jadrove-gpu-8gb-256gb-ssd-cz-temne-inkoustova_ien266423.jpg",
        "/images/019B6ClRyAnAN24qsDDI50I-3.webp",
        "/images/Apple-MacBook-Air-15-M2-Space-Gray-MC-Solution-BD.webp",
      ],
    },
    {
      id: 6,
      name: "PlayStation",
      price: 755.99,
      image: "/images/cfi2016b01_102-7237-000125_p-img_4_.jpg",
      description: "Track your fitness and stay connected on the go.",
      additionalImages: [
        "/images/cfi2016b01_102-7237-000125_p-img_4_.jpg",
        "/images/PS5-Digital-Hero1.webp",
        "/images/10252887-PS5_Slim_Digital.jpg",
        "/images/PS5 charger.png",
      ],
    },
    {
      id: 7,
      name: "VR",
      price: 569.99,
      image: "/images/apple-vr-headset-february-2021-2.jpg",
      description: "Track your fitness and stay connected on the go.",
      additionalImages: [
        "/images/apple-vr-headset-february-2021-2.jpg",
        "/images/headset.webp",
        "/images/apple-xr-headset.avif",
        "/images/air-sg.jpg",
      ],
    },
      {
        id: 8,
        name: "Imac",
        price: 999.99,
        image: "/images/6515350d907e1d1894347c6d-apple-imac-all-in-one-desktop-27-inch.jpg",
        description: "High-quality sound",
        additionalImages: [
          "/images/6515350d907e1d1894347c6d-apple-imac-all-in-one-desktop-27-inch.jpg",
          "/images/imac-og-202410_GEO_AE.jpeg",
          "/images/Imac.jpeg",
          "/images/Apple-iMac-M4-25.jpg.webp"
        ],
      },
      
  ],
};   



const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addReview: (
      state,
      action: PayloadAction<{ productId: number; review: Review }>
    ) => {
      const { productId, review } = action.payload;
      if (!review) return;
      const product = state.products.find(p => p.id === productId);
      if (product) {
        product.reviews = product.reviews ? [...product.reviews, review] : [review];
        localStorage.setItem("reviews", JSON.stringify(state.products));
      }
    },
    editReview: (
      state,
      action: PayloadAction<{ productId: number; index: number; comment: string }>
    ) => {
      const product = state.products.find(p => p.id === action.payload.productId);
      if (product && product.reviews && product.reviews[action.payload.index]) {
        product.reviews[action.payload.index].comment = action.payload.comment;
        localStorage.setItem("reviews", JSON.stringify(state.products));
      }
    },
    deleteReview: (
      state,
      action: PayloadAction<{ productId: number; index: number }>
    ) => {
      const product = state.products.find(p => p.id === action.payload.productId);
      if (product && product.reviews) {
        product.reviews.splice(action.payload.index, 1);
        localStorage.setItem("reviews", JSON.stringify(state.products));
      }
    },
    loadReviewsFromStorage: (state) => {
      const saved = localStorage.getItem("reviews");
      if (saved) {
        const parsed = JSON.parse(saved);
        for (let p of parsed) {
          if (Array.isArray(p.reviews)) {
            p.reviews = p.reviews.filter((r: null) => r !== null);
          }
        }
        state.products = parsed;
      }
    },
  },
  // extraReducers: (builder) => {
  //   builder
  //   .addCase(fetchProductsAsync.pending, (state) => {
  //     state.loading = true;
  //     state.error = null;
  //   })
  //   .addCase(fetchProductsAsync.fulfilled, (state, action: PayloadAction<Product[]>) => {
  //     state.loading = false;
  //     state.products = action.payload;
  //   })
  //   .addCase(fetchProductsAsync.rejected, (state, action) => {
  //     state.loading = false;
  //     state.error = action.error.message || 'Failed to fetch products';
  //   });
  // }
});

export const { addReview, editReview, deleteReview, loadReviewsFromStorage } =
  productsSlice.actions;
export default productsSlice.reducer;
