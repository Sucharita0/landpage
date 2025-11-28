import { pricingOptions } from "../constant/menu";
import { SquareCheck } from 'lucide-react';
export function Price(){

    return(
        <div className="mt-0 bg-gray-600 text-[white]">
           <h2 className="text-xl sm:text-2xl lg:text-3xl text-center my-8 pt-6 font-bold">Pricing</h2> 
           <div className="flex flex-wrap">
            {
                pricingOptions.map((opt,index)=>(
                    <div key={index} className="w-full sm:w-1/2 lg:w-1/3 p-2">
                        <div className="p-10 rounded-xl border-2">
                           <p className="text-4xl mb-8 font-bold">{opt.title}</p> 
                           <p className="mb-8">
                                <span className="text-4xl mt-6 mr-2">
                                    {opt.price}
                                </span>
                                <span>/Month</span>
                           </p>
                           <ul className="">
                            {
                                opt.features.map((feat,index)=>(
                                    <li key={index} className="mt-8 flex items-center">
                                        <SquareCheck/>
                                        <span className="ml-2">{feat}</span>
                                    </li>
                                ))
                            }
                           </ul>
                           
                       <a href="#" className="flex justify-center items-center text-center h-12 p-2 mt-10 tracking-tight text-xl border-0 rounded-xl bg-green-200 hover:bg-[green] transition duration-200 text-black">
                            
                            Subscribe</a>
              
                        </div>
                    </div>
                ))
            }
           </div>
        </div>
    )
}