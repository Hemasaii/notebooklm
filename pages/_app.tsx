// frontend/pages/_app.tsx
import { Provider } from "react-redux";
// pages/_app.tsx
import "@/styles/globals.css";
import { store } from "@/store/roadmap";
import type { AppProps } from "next/app";

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <Component {...pageProps} />
    </Provider>
  );
}