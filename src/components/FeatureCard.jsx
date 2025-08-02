import { useEffect } from "react"

const FeatureCard = (props) => {


        console.log(props) // { title: 'this is title', description: 'this is description' }
        const { show, title, description } = props
    return (
         <div className='cards'>
            <h3>{title}</h3>
            <p>{description}</p>
            <button onClick={()=> show(title)}>show my name</button>
        </div>
    )
}


export default FeatureCard