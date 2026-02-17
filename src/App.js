import logo from "./logo.svg";
import "./App.css";
import OrderingExample from "./components/NavBarComponent";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";


//https://admarketingind.in/


function App() {
  return (
    <div className="bg-black">
      <BrowserRouter>
        <OrderingExample />

        <Routes>
          <Route index  element={<Home />} />
          <Route
            path="*"
            element={() => <h1 style={{ marginTop: "80px" }}>Not Found</h1>}
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
