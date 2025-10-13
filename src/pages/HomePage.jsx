import React, { useEffect, useState } from 'react'

import data from '../../shopping_cart.json';

import { useNavigate } from 'react-router-dom';


const HomePage = () => {

    const [click,setClick] = useState({});

    const navigate = useNavigate();


    const [arr,setArr] = useState([]);

    const [elementCount,setElementCount]=useState({})

    function handleClick(info){

        setClick(prev=>{

            prev[info]??=0

            if (prev[info]) return

             setArr(prev=>{
                if (prev.includes(info)){

                    prev.filter(x=>x!=info)
                    return prev

                }else{
                    prev=[...prev,info]
                    return prev
                }
            })

            return prev
        })
    }
    function handleminus(info){
        setElementCount(prev=>{
            if (!prev[info]){
                    prev[info]??=0
                            return prev
            }else{
                prev[info]--
            }
            return prev
        })
    }
    function handleadd(info){

        setElementCount(prev=>{
            if (!prev[info]){
                    prev[info]??=1
                    return prev
            }else{
                prev[info]++
            }
            return prev

        })

    }
    console.log(elementCount)
  return (
    <>
    <div className='p-4'>
        <div className='flex justify-between '>
            <div className='text-4xl text-yellow-500'>shop <span className='text-green-400'>++</span></div>
            <img src="../home/hari/reviewoct13/my-project/public/cart_icon.svg" alt="" />
        </div>
        <hr />

        <div className='grid grid-cols-4 gap-3 mt-8'>
            {data['cart'].map(item=>(
                <div className='flex flex-col items-center gap-3'>

                <div className='w-[200px] h-[200px] flex flex-col gap-2 p-2 border border-black rounded-md bg-amber-300'>
                    <div>{item.name}</div>
                    <div>{item.description}</div>
                    <div>${item.price}</div>
                </div>
                <div>
                    <button 
                    className={`${ arr.includes(item.name) ? 'hidden' : 'block' } 'p-2 bg-blue-500 rounded-md text-center h-8'`} onClick={()=>handleClick(item.name)}>
                        addto cart
                    </button> 
                    <div className={`${arr.includes(item.name)  ? 'block' : 'hidden'} flex justify-between w-full `}>
                        <button className='w-[20px] h-[20px] font-extrabold bg-blue-400 rounde-md text-center' onClick={()=>handleminus(item.name)}>-</button>
                        <div>{elementCount[item.name]}</div>
                        <button className='w-[20px] h-[20px]  font-extrabold bg-blue-400 rounde-md text-center' onClick={()=>handleadd(item.name)}>+</button>
                    </div>
                </div>
                </div>
            ))}
        </div>
        <div className='flex justify-end' >
            <button className='p-2 bg-blue-300 border' onClick={()=>navigate('/next')}>next</button>
        </div>
    </div>
    </>
  )
}

export default HomePage