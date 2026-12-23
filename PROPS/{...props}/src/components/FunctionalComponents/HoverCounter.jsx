/* eslint-disable react-refresh/only-export-components */
import UpdatedComponent from "../HOC/HOC";


function HoverCounter(props){

    // Props Destructuring
    const { count, incrementCount, name} = props;

    return(
        <>
            <h1 onMouseOver={incrementCount}> {name} Hovered {count}</h1>
        </>
    )
}

export default UpdatedComponent(HoverCounter)