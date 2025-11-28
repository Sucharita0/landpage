import { University } from 'lucide-react';
import { navItems } from '../constant/menu';
import { Menu } from 'lucide-react';
import { X } from 'lucide-react';
import { useState } from 'react';

export function Navbar(){

    const[isOpen,setIsOpen] = useState(false);
    return(
        <>
        <nav className="fixed top-0 z-50 p-4 w-full bg-black text-[white]">
            <div className="px-4 mx-auto text-sm">
                <div className="flex justify-between items-center">
                    <div className="flex items-center">
                             <University className='w-8 h-8 mr-2 text-green-300'/>
                             <span className='text-xl tracking-tight'>SoftTech</span> 

                    </div>
                    {/*desktop*/}
                       <ul className='hidden lg:flex lg:space-x-12'>
                        {
                            navItems.map((item,index)=>(
                                <li key={index}>
                                    <a href={item.href}>{item.label}</a>
                                </li>
                            ))
                        }
                        </ul> 
                            <div className='hidden lg:flex justify-center space-x-12 items-center'>
                                <a href='#' className='py-2 px-3 border rounded-md'>Sign In</a>
                                    <a href='#' className='bg-green-300 hover:bg-green-700 py-2 px-3 rounded-md'>create an account</a>
                            </div>
                            {/*icon menu*/}
                            <div className='block lg:hidden'>
                               {
                                isOpen?(
                                    <X className='text-3xl text-[white]' onClick={()=>setIsOpen(false)}/>
                                ):(
                                      <Menu className='text-3xl text-[white]' onClick={()=>setIsOpen(true)}/>
                                )
                               }
                            </div>
                </div>

                       
                                
            </div>
        </nav>
        {/*mobile*/}
            <div className={`${isOpen? "block" :"hidden"} bg-gray-300 p-2 mt-17`}>
                    <ul className='flex flex-col items-center space-y-8 text-[black]'>
                        {
                            navItems.map((item,index)=>(
                                <li key={index}>
                                    <a href={item.href}>{item.label}</a>
                                </li>
                            ))
                        }
                        </ul> 
            </div>
        </>
    )
}