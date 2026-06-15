import React from 'react'
import styles from './input.module.css'
function Order() {
  return (
    <div className=' pt-3'>
        <h5 className='pe-4'>پیگیری سفارش</h5>
        <form action="">
            <div className={styles.input}>
                <label htmlFor=""> کد خرید شما</label>
                <input type="Number" className='w-50 p-1' placeholder='کد خرید شما ..' />
            </div>
            <div className={styles.input}>
                <label htmlFor="">ایمیل</label>
                <input type="email" className='w-50 mt-4 p-1' placeholder='ایمیل شما ...' />
            </div>
            <div className='text-center pt-3'>

            <button className='btn btn-danger'>پیگیری سفارش</button>
            </div>
        </form>
    </div>
  )
}

export default Order