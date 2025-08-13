"use client"
import Image from "next/image";

const CartModal = () => {

     const cartItems = true

     return (
          <div className="w-max absolute p-4 rounded-md shadow-[0_3px_10px_rgba(0,0,0,0.2)] bg-white top-12 right-0 flex flex-col gap-6 z-20">
               {!cartItems ? (
                    <div className="">Cart is Empty</div>
               ) : (
                    <>
                    <h2 className="text-xl font-semibold">Shopping Cart</h2>

                    {/* LIST */}
                    <div className="flex flex-col gap-4">
                         {/* ITEM 1 */}
                         <div className="flex gap-3">
                              <Image
                                   src="https://images.unsplash.com/photo-1748077472389-017a7766cc9f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMDF8fHxlbnwwfHx8fHw%3D"
                                   alt="product"
                                   width={60}
                                   height={60}
                                   className="object-cover rounded-md"
                              />
                              <div className="flex flex-col justify-between w-full">
                                   <div className="flex items-center justify-between">
                                        <h3 className="font-semibold text-base">Product Name</h3>
                                        <span className="font-semibold">$49</span>
                                   </div>
                                   <div className="text-sm text-gray-500">
                                        available
                                   </div>
                                   <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Qty. 2</span>
                                        <span className="text-blue-500 cursor-pointer">Remove</span>
                                   </div>
                              </div>
                         </div>
                         
                         {/* ITEM 2 */}
                         <div className="flex gap-3">
                              <Image
                                   src="https://images.unsplash.com/photo-1748077472389-017a7766cc9f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMDF8fHxlbnwwfHx8fHw%3D"
                                   alt="product"
                                   width={60}
                                   height={60}
                                   className="object-cover rounded-md"
                              />
                              <div className="flex flex-col justify-between w-full">
                                   <div className="flex items-center justify-between">
                                        <h3 className="font-semibold text-base">Product Name</h3>
                                        <span className="font-semibold">$49</span>
                                   </div>
                                   <div className="text-sm text-gray-500">
                                        available
                                   </div>
                                   <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Qty. 2</span>
                                        <span className="text-blue-500 cursor-pointer">Remove</span>
                                   </div>
                              </div>
                         </div>
                    </div>

                    {/* SUBTOTAL SECTION */}
                    <div className="border-t pt-4">
                         <div className="flex items-center justify-between font-semibold text-lg mb-2">
                              <span>Subtotal</span>
                              <span>$49</span>
                         </div>
                         <p className="text-sm text-gray-500 mb-4">
                              Shipping and taxes calculated at checkout.
                         </p>
                         <div className="flex gap-3">
                              <button className="flex-1 rounded-md py-3 px-4 border border-gray-300 text-gray-700 font-medium">
                                   View Cart
                              </button>
                              <button className="flex-1 rounded-md py-3 px-4 bg-black text-white font-medium">
                                   Checkout
                              </button>
                         </div>
                    </div>
                    </>
               )}
          </div>
     )
}

export default CartModal;