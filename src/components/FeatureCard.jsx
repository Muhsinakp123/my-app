import { useEffect } from "react"

const FeatureCard = (props) => {


        // console.log(props) // { title: 'this is title', description: 'this is description' }
    return (
         <div className='cards'>
            <h3>{props.title}</h3>
            <p>{props.description}</p>
        </div>
    )
}


export default FeatureCard