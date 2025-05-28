
import type { AppProps } from "next/app";
import { appWithTranslation } from "next-i18next";
import { Provider } from "react-redux";
import { store } from "@/store/store";
import { AuthProvider } from "@/contexts/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "@/styles/globals.css";


function MyApp({ Component, pageProps }: AppProps) {

  return (
    <Provider store={store}>
      <AuthProvider>
        <Component {...pageProps} />
        <ToastContainer position="top-right" autoClose={3000} />
      </AuthProvider>
    </Provider>
  );
}

export default appWithTranslation(MyApp);
