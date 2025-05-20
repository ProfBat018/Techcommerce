import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { validateAddressWithAPI } from '@/utils/addressValidator';

interface UserDetails {
  name: string;
  email: string;
  password: string;
  address: string[];
  primaryAddressIndex?: number;
}

interface AccountSettingsState {
  userDetails: UserDetails;
  tempUserDetails: UserDetails;
  profileImage: string | null;
  isEditing: boolean;
  isPasswordVisible: boolean;
  isMenuOpen: boolean;
  isModalOpen: boolean;
  isLoaded: boolean;
  errors: { [key: string]: string };
}

const defaultDetails: UserDetails = {
  name: 'John Doe',
  email: 'john@example.com',
  password: '',
  address: ['Baku, Azerbaijan'],
  primaryAddressIndex: 0,
};

const initialState: AccountSettingsState = {
  userDetails: defaultDetails,
  tempUserDetails: defaultDetails,
  profileImage: '/EF ecommerce-2.png',
  isEditing: false,
  isPasswordVisible: false,
  isMenuOpen: false,
  isModalOpen: false,
  isLoaded: false,
  errors: {},
};

const accountSettingsSlice = createSlice({
  name: 'accountSettings',
  initialState,
  reducers: {
    setUserDetails: (state, action: PayloadAction<UserDetails>) => {
      state.userDetails = action.payload;
    },
    setTempUserDetails: (state, action: PayloadAction<UserDetails>) => {
      state.tempUserDetails = action.payload;
    },
    setProfileImage: (state, action: PayloadAction<string | null>) => {
      state.profileImage = action.payload;
    },
    setEditing: (state, action: PayloadAction<boolean>) => {
      state.isEditing = action.payload;
    },
    setPasswordVisible: (state, action: PayloadAction<boolean>) => {
      state.isPasswordVisible = action.payload;
    },
    setMenuOpen: (state, action: PayloadAction<boolean>) => {
      state.isMenuOpen = action.payload;
    },
    setModalOpen: (state, action: PayloadAction<boolean>) => {
      state.isModalOpen = action.payload;
    },
    setLoaded: (state, action: PayloadAction<boolean>) => {
      state.isLoaded = action.payload;
    },    
    setErrors: (state, action: PayloadAction<{ [key: string]: string }>) => {
      state.errors = action.payload;
    },
    addAddress: (state, action: PayloadAction<string>) => {
      state.tempUserDetails.address.push(action.payload);
    },
    removeAddress: (state, action: PayloadAction<number>) => {
      state.tempUserDetails.address.splice(action.payload, 1);
    },
    updateAddress: (state, action: PayloadAction<{ index: number; value: string }>) => {
      state.tempUserDetails.address[action.payload.index] = action.payload.value;
    },
    setPrimaryAddress: (state, action: PayloadAction<number>) => {
      state.userDetails.primaryAddressIndex = action.payload;
      state.tempUserDetails.primaryAddressIndex = action.payload;
    },
  },
});

export const saveChangesAsync = createAsyncThunk(
  'accountSettings/saveChanges',
  async (_, { getState, dispatch, rejectWithValue }) => {
    const state = (getState() as any).accountSettings;

    const newErrors: { [key: string]: string } = {};
    let hasErrors = false;

    for (let idx = 0; idx < state.tempUserDetails.address.length; idx++) {
      const addr = state.tempUserDetails.address[idx];
      if (!addr.trim()) {
        newErrors[`address-${idx}`] = "Address cannot be empty";
        hasErrors = true;
      } else {
        const isValid = await validateAddressWithAPI(addr);
        if (!isValid) {
          newErrors[`address-${idx}`] = "Address does not exist";
          hasErrors = true;
        }
      }
    }

    if (
      state.tempUserDetails.address.length > 1 &&
      (state.tempUserDetails.primaryAddressIndex === undefined ||
        state.tempUserDetails.primaryAddressIndex === null)
    ) {
      return rejectWithValue("Please select a primary address.");
    }

    if (hasErrors) {
      dispatch(setErrors(newErrors));
      return rejectWithValue("Validation errors occurred.");
    }

    dispatch(setUserDetails(state.tempUserDetails));
    localStorage.setItem("userDetails", JSON.stringify(state.tempUserDetails));
    dispatch(setEditing(false));
    dispatch(setPasswordVisible(false));
    return true;
  }
);

export const {
  setUserDetails,
  setTempUserDetails,
  setProfileImage,
  setEditing,
  setPasswordVisible,
  setMenuOpen,
  setModalOpen,
  setErrors,
  setLoaded,
  addAddress,
  removeAddress,
  updateAddress,
  setPrimaryAddress
} = accountSettingsSlice.actions;



export const defaultUserDetails = defaultDetails;
export default accountSettingsSlice.reducer;
