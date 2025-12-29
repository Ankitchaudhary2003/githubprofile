
import "./card.css"
function Card({image,name}){


 return(
  <>
   <div className='card'>
    <div className='img'><img src={image}/></div>
    <div className='info'>Name:{name} </div>
    </div>
  </>
 
 )
}
export default Card
