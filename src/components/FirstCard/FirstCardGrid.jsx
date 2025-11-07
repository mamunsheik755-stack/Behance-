import { productData } from "../../staticData"
import productCard from"../productCard"

const FirstCardGrid = (firstSection = true) => {
  return (
   <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6'>
    {firstSection
     ?productData?.map((product => <productCard key={product.id} product= {product}/>)
     )) 
     :allproductData?.map((product => <productCard key={product.id} product= {product}/>

    ))}
   </div>
  );
};

export default FirstCardGrid
