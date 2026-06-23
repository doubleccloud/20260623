import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css';
import Home from "./views/Home";
import Sub1 from "./views/Sub1";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element ={<Home />}/>       
        <Route path="/sub1" element ={<Sub1 />}/>       
      </Routes>
    </BrowserRouter>
  );
}

export default App;
