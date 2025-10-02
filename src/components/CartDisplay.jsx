import  { useContext } from 'react'
import { cartContext } from '../utils/CartStore'
import { Button } from 'react-bootstrap'

function CartDisplay({isCartOpen,setIsCartOpen}) {
    const {cart}=useContext(cartContext)
  return (
    <div className='cart-display' style={{width:isCartOpen?"40%":"0"}}>
        <strong onClick={()=>setIsCartOpen(false)}>X</strong>
        {cart.map(ele=><div key={ele.product.id} className='bg-light text-dark'>
            <div className='d-flex gap-2 p-2 '>
                <h5>{ele.product.title}</h5>
                <p>{ele.product.price}</p>
            </div>
            <div className='d-flex gap-2 p-2'>
                 <Button variant='success'>+</Button>
                  <Button >-</Button>
                   <Button variant='danger'>del</Button>
            </div>
            <hr />
        </div>
    )}

    </div>
  )
}

export default CartDisplay