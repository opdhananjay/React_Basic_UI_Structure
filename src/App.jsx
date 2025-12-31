import { BrowserRouter, Routes ,Route} from "react-router-dom";
import './App.css'
import Header from './Components/Header/Header';
import Footer from './Components/Footer/Footer';
import About from './Components/About/About';
import UI1 from "./Components/UI_1/UI1";
import Section1 from "./Components/Section1/Section1";
import Section2 from "./Components/Section2/Section2";

function App() {

  const users = [
    {
      img:'https://images.unsplash.com/photo-1589183440456-34d255090e7b?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      tag:'Satisfied'
    },
    {
      img:'https://images.unsplash.com/photo-1675098979569-0c11c35386c2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      tag:'Underserved'
    },
    {
      img:'https://images.unsplash.com/photo-1670233727048-3513478ecca8?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      tag:'Underbanked'
    },
    {
      img:'https://images.unsplash.com/photo-1589183440456-34d255090e7b?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      tag:'Underserved'
    },
    {
      img:'https://images.unsplash.com/photo-1589183440456-34d255090e7b?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      tag:'Underserved'
    },
  ];

  return (
    <>
      <div>
        <Section1 users={users} />
        <Section2/>
      </div>

      {/* <BrowserRouter>
        <Header/>
          <Routes>
              <Route path="/About" element={<About/>} />
              <Route path="/UI1" element={<UI1/>} />
          </Routes>
        <Footer/>
      </BrowserRouter> */}
    </>
  )
}

export default App
