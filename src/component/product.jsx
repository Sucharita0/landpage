import {features} from '../constant/menu';
export function Product(){

    return(
        <div className="mt-0 text-[white] min-h-[600px] bg-blue-950">
            
                <h4 className="text-xl text-center mt-10 pt-6 font-bold px-2 py-2 uppercase">Products</h4>
                <h2 className="text-2xl sm:text-4xl text-center lg:text-5xl lg:mt-10 tracking-wide">Select your choice</h2>
            

            <div className="flex flex-wrap mt-10 lg:mt-20">
                {
                    features.map((prod,index)=>(
                        <div key={index} className='w-full sm:1/2 lg:w-1/3'>
                           <div className='flex'>
                                 <div className='flex mx-6 h-10 w-10 p-2 justify-center items-center rounded-full'>{prod.icon}</div>
                        
                        <div>
                            <h5 className='mt-1 mb-6 text-xl'>{prod.text}</h5>
                            <p>{prod.description}</p>
                        </div>
                        </div>
                           </div>
                    ))
                }
            </div>
        </div>
    )
}