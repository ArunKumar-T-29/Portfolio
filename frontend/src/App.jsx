import { Toaster } from "react-hot-toast";

import Home from "./pages/Home";

function App() {
  return (
    <>
      <Home />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
        }}
      />
    </>
  );
}

export default App;