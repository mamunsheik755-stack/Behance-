import { productData } from "../../staticData"
import productCard from"../productCard"

const FirstCardGrid = () => {
  return (
   <div className='grid grid-cols-6 gap-6'>
     {productData?.map(product => <productCard key={product.id} product= {product}/>)}
   </div>
  )
}

export default FirstCardGrid
