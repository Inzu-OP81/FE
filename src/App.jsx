import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // ✅ FIX
import Chat from "./components/chat";
import Timer from "./components/Timer";
import "./App.css";
import PdfUpload from "./components/pdf";
import { lazy , Suspense } from "react";
// import FilterSortExample from "./components/Filter";

function App() {
  const [count, setCount] = useState(0);
  const FilterSortExample = lazy(()=> import("./components/Filter"))
  return (
    <Router>
      <Routes >
        <Route path="/Filter" element={
         <Suspense fallback={<div>...Loading</div>}>
          <FilterSortExample />
         </Suspense>
        } />
      </Routes> 

      {/* ✅ This can be shown on all pages */}
      <div className="h-full w-full flex items-center justify-center">
        <Chat />
        <PdfUpload />
        <Timer />
      </div>
    </Router>
  );
}

export default App;
