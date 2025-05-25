import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Provider } from "react-redux";
import { store } from "@/store/store";
import { AuthProvider } from "@/contexts/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { SWRConfig } from "swr";
import axios from "axios";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <AuthProvider>
          <SWRConfig value={{ fetcher: (url) => axios.get(url).then(res => res.data) }}>
              <Component {...pageProps} />
          </SWRConfig>
        <ToastContainer position="top-right" autoClose={1000} />
      </AuthProvider>

    </Provider>
  );
}
