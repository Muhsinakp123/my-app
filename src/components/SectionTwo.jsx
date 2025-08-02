import { features } from "../data/features"
import FeatureCard from "./FeatureCard"


const SectionTwo = () => {

  const showName = (name) => {
    alert( `Hiii ${name}`)
  }

    return(
        <section id='second-section'>
            <div className='container'>
            <h1>Features</h1>
            <div className='three-cards'>
              {
                features.slice(0,3).map((item)=> <FeatureCard title={item.title} description={item.description} show={showName}/> )
              }
            </div>
            </div>
          </section>
    )
}

export default SectionTwo