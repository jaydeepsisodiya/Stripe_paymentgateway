import React, { useEffect ,useState} from 'react'
import './cartstyle.css'
import { useDispatch, useSelector } from 'react-redux';
import { addToCart ,removeToCart,removeSingleItem,cleardata} from '../redux/features/cartSlice';
import toast from 'react-hot-toast';
import {loadStripe} from '@stripe/stripe-js';

function CartDetails() {
    


    const {carts}=useSelector((state)=>state.allCart)
    console.log(carts,"datadatadata")
    // console.log(carts,"data....")
    const dispatch=useDispatch();
    const handleIncrement=(e)=>{
        dispatch(addToCart(e))
        toast.success("Item is added from your card")
    }

    const removedata=(id)=>{
        dispatch(removeToCart(id))
         toast.success("Item is remove from your card")
    }
    const handleDecrement=(e)=>{
        dispatch(removeSingleItem(e))
        toast.success("Item is remove from your card")
    }
  const EmptyData=()=>{
    dispatch(cleardata())
     toast.success("Card is Empty")

  }
  const [price,setPrice]=useState(0)
  const [quantity,setQuantity]=useState(0);

  const total=()=>{
    let totalprice=0
    carts.map((ele,index)=>{
        totalprice=ele.price*ele.qty+totalprice
    })
    setPrice(totalprice)
  }

  const countquantity=()=>{
    let totalquantity=0
    carts.map((ele,index)=>{
        totalquantity=ele.qty+totalquantity
    })
    setQuantity(totalquantity)
  }
  useEffect(()=>{
    total()
  },[total])
  useEffect(()=>{
  countquantity()
  },[countquantity])
 
  const makePayment=async()=>{
    const stripe = await loadStripe("pk_test_51RFnhZHJ7991sxFZhnIjpgh5MmyK9lYd643II8y0hc7Y8lqkjLTIGGq0NraGwiUurtlUrn31kSmDs4Od7zJWGqpn0092ogfeny");

    const body={
        products:carts
    }
    const headers={
        "Content-Type":"application/json"
    }
    const response=await fetch("http://localhost:7000/api/create-checkout-session",{
        method:"Post",
        headers:headers,
        body:JSON.stringify(body)
    })
    const session=await response.json();
    const result=stripe.redirectToCheckout({
        sessionId:session.id
    });
    if(result.error){
        console.log(result.error)
    }
  }
  
  return (
    <div className='row justify-content-center m-0'>
    <div className='col-md-8 mt-5 mb-5 cardsdetails '>
        <div className='card'>
            <div className='card-header bg-dark p-3'>
               <div className='card-header-flex'>
                 <h5 className='text-white m-0'>Cart Calculation {`${(carts.length)}`}</h5>
                {
                    carts.length>0?<button className='btn btn-danger mt-0 btn-sm' onClick={EmptyData}><i className='fa fa-trash-alt mr-2'><span>Empty Cart</span></i></button>:""
                }
               </div>
            </div>
            <div className="card-body p-0">
           {
            carts.length==0?<table className='table cart-table mb-0'>
             <tbody>
                <tr>
                    <td colSpan={6}>
                      <div className='cart-empty'>
                       <i className='fa fa-shopping-cart'></i>
                       <p>Your Cart Is Empty</p>
                      </div>
                    </td>
                </tr>
             </tbody>
            </table>:<table className='table cart-table mb-0 table-responsive-sm'>
            <thead>
                <tr>
                    <th>Action </th>
                    <th>Product</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th className='text-right'><span id='amount' className='amount'>Total Amount</span></th>
                </tr>
            </thead>
            <tbody>
                {
                    carts.map((data,index)=>(
                        <tr>
                            <td>
                                <button className='prdct-delete' onClick={()=>removedata(data.id)}><i className='fa fa-trash-alt mr-2'></i></button>
                            </td>
                            <td>
                                <div className='product-img'>
                                     <img src={data.imgdata} />
                                </div>
                               
                            </td>
                            <td><div className="product-name">
                                <p>{data.dish}</p>
                                </div></td>
                                <td>{data.price}</td>
                               <td>
  <div className="prdct-qty-container">
    {/* Decrement */}
    <button 
      className='prdct-qty-btn' 
      type='button' 
      onClick={() => data.qty <= 1 ? removedata(data.id) : handleDecrement(data)}
    >
      <i className='fa fa-minus'></i>
    </button>

    {/* Qty Display */}
    <input 
      type='text' 
      className='qty-input-box' 
      value={data.qty} 
      disabled
    />

    {/* Increment */}
    <button 
      className='prdct-qty-btn' 
      type='button' 
      onClick={() => handleIncrement(data)}
    >
      <i className='fa fa-plus'></i>
    </button>
  </div>
</td>

                                <td className='text-right'>{data.qty*data.price}</td>
                        </tr>
                    ))
                }
            </tbody>
            <tfoot>
                <tr>
                    <th>
                        &nbsp;
                    </th>
                    <th colSpan={2}>
                        &nbsp;
                    </th>
                    <th>
                        Items In Cart <span className='ml-2 mr-2'>:


                        </span>
                        <span className='text-danger'>
                            {quantity}
                        </span>

                    </th>
                     <th className='text-right'>
                        Total Price <span className='ml-2 mr-2'>:


                        </span>
                        <span className='text-danger'>
                            {price}
                        </span>

                    </th>
                     <th className='text-right'>
                      <button className='btn btn-success' onClick={makePayment}>CheckOut 
</button>  
                    </th>
                </tr>
            </tfoot>
            </table>
           }
            </div>
        </div>
    </div>
    </div>
  )
}

export default CartDetails
