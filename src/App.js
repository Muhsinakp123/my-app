import logo from './logo.svg';
import './App.css';
import ChildComponent from './components/ChildComponent';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeBanner from './components/HomeBanner';
import SectionTwo from './components/SectionTwo';
import SectionThree from './components/SectionThree';
import SectionFour from './components/SectionFour';
import SectionFive from './components/SectionFive';

function App() {
  return (
      <>  
      
        <Header/>
        
        <main>
          <HomeBanner/>
          <SectionTwo/>
          <SectionThree/>
          <SectionFour/>
          <SectionFive/>
        </main>
          <Footer/>
      </>
  );
}

export default App;


