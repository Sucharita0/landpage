import { testimonials } from "../constant/menu"
export function Testimonial(){

    return(
        <div className="bg-gray-950">
         <h2 className="text-2xl sm:text-3xl text-[white] lg:text-4xl text-center my-8 pt-6">Talk of People</h2> 
            <div className="flex flex-wrap justify-center text-[white]">
                {
                    testimonials.map((test,index)=>(
                       <div key={index} className="w-full sm:w-1/2 lg:w-1/3 px-4 py-2">
                           <div className="bg-neutral-900 rounded-md p-6 text-md border border-neutral-800 font-thin">
                            <p>{test.text}</p>
                             <div className="flex mt-8 items-start">
                                <img className="w-12 h-12 mr-6 rounded-full border border-neutral-300"
                                src={test.image} alt=""/>
                                <div>
                                    <h6>{test.user}</h6>
                                    <span className="text-sm font-normal italic text-neutral-600">{test.company}</span>
                                </div>
                             </div>
                            
                            </div> 
                       </div>
                    ))
                }
            </div>
        </div>
    )
}