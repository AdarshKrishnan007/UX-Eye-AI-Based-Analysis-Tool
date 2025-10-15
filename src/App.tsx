import { Suspense } from "react";
import { useRoutes, Routes, Route } from "react-router-dom";
import Home from "./components/home";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        {import.meta.env.VITE_TEMPO === "true" && (() => {
          try {
            const routes = require("tempo-routes");
            return useRoutes(routes.default || routes);
          } catch {
            return null;
          }
        })()}
      </>
    </Suspense>
  );
}

export default App;