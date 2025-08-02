import { features } from "../data/features"
import FeatureCard from "./FeatureCard"


const SectionThree = () => {

    const showName = (name) => {
        alert(name)
    }

    return (
        
          <section>
            <div className='third-section container'>
              <div className='contents'>
                <h2>More Features</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. </p>
              </div>
              {
                features.slice(3).map((item)=> <FeatureCard title={item.title} description={item.description} show={showName}/> )
              }
            </div>
          </section>
    )
}
export default SectionThree