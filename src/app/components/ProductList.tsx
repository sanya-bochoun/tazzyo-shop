import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const ProductList = () => {
     return (
          <div className='mt-12 flex gap-x-8 gap-y-16 justify-between flex-wrap'>
               <Link href="/test" className='w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]'>
                    <div className='relative w-full h-80'>
                         <Image src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Classic T-Shirt'
                              className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
                         />
                         <Image src="https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                              fill sizes="25vw"
                              alt='Classic T-Shirt Back'
                              className="absolute object-cover rounded-md"
                         />
                    </div>
                    <div className="flex justify-between">
                         <span className="font-medium">
                              Classic T-Shirt
                         </span>
                         <span className="font-semibold">
                              $25
                         </span>
                    </div>
                    <div className="text-sm text-gray-500">Comfortable cotton t-shirt</div>
                    <button className='rounded-2xl ring-1 ring-tazzyo text-tazzyo w-max py-2 px-4 text-xs hover:bg-tazzyo hover:text-white transition-all duration-300'>Add to cart</button>
               </Link>

               <Link href="/test" className='w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]'>
                    <div className='relative w-full h-80'>
                         <Image src="https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Denim Jacket'
                              className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
                         />
                         <Image src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Denim Jacket Back'
                              className="absolute object-cover rounded-md"
                         />
                    </div>
                    <div className="flex justify-between">
                         <span className="font-medium">
                              Denim Jacket
                         </span>
                         <span className="font-semibold">
                              $89
                         </span>
                    </div>
                    <div className="text-sm text-gray-500">Vintage style denim jacket</div>
                    <button className='rounded-2xl ring-1 ring-tazzyo text-tazzyo w-max py-2 px-4 text-xs hover:bg-tazzyo hover:text-white transition-all duration-300'>Add to cart</button>
               </Link>

               <Link href="/test" className='w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]'>
                    <div className='relative w-full h-80'>
                         <Image src="https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Summer Dress'
                              className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
                         />
                         <Image src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Summer Dress Back'
                              className="absolute object-cover rounded-md"
                         />
                    </div>
                    <div className="flex justify-between">
                         <span className="font-medium">
                              Summer Dress
                         </span>
                         <span className="font-semibold">
                              $65
                         </span>
                    </div>
                    <div className="text-sm text-gray-500">Light and comfortable dress</div>
                    <button className='rounded-2xl ring-1 ring-tazzyo text-tazzyo w-max py-2 px-4 text-xs hover:bg-tazzyo hover:text-white transition-all duration-300'>Add to cart</button>
               </Link>

               <Link href="/test" className='w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]'>
                    <div className='relative w-full h-80'>
                         <Image src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Sneakers'
                              className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
                         />
                         <Image src="https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Sneakers Side'
                              className="absolute object-cover rounded-md"
                         />
                    </div>
                    <div className="flex justify-between">
                         <span className="font-medium">
                              Sneakers
                         </span>
                         <span className="font-semibold">
                              $120
                         </span>
                    </div>
                    <div className="text-sm text-gray-500">Comfortable running shoes</div>
                    <button className='rounded-2xl ring-1 ring-tazzyo text-tazzyo w-max py-2 px-4 text-xs hover:bg-tazzyo hover:text-white transition-all duration-300'>Add to cart</button>
               </Link>

               <Link href="/test" className='w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]'>
                    <div className='relative w-full h-80'>
                         <Image src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Backpack'
                              className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
                         />
                         <Image src="https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Backpack Side'
                              className="absolute object-cover rounded-md"
                         />
                    </div>
                    <div className="flex justify-between">
                         <span className="font-medium">
                              Backpack
                         </span>
                         <span className="font-semibold">
                              $75
                         </span>
                    </div>
                    <div className="text-sm text-gray-500">Spacious and durable backpack</div>
                    <button className='rounded-2xl ring-1 ring-tazzyo text-tazzyo w-max py-2 px-4 text-xs hover:bg-tazzyo hover:text-white transition-all duration-300'>Add to cart</button>
               </Link>

               <Link href="/test" className='w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]'>
                    <div className='relative w-full h-80'>
                         <Image src="https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Watch'
                              className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
                         />
                         <Image src="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Watch Side'
                              className="absolute object-cover rounded-md"
                         />
                    </div>
                    <div className="flex justify-between">
                         <span className="font-medium">
                              Watch
                         </span>
                         <span className="font-semibold">
                              $199
                         </span>
                    </div>
                    <div className="text-sm text-gray-500">Elegant timepiece</div>
                    <button className='rounded-2xl ring-1 ring-tazzyo text-tazzyo w-max py-2 px-4 text-xs hover:bg-tazzyo hover:text-white transition-all duration-300'>Add to cart</button>
               </Link>

               <Link href="/test" className='w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]'>
                    <div className='relative w-full h-80'>
                         <Image src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Sunglasses'
                              className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
                         />
                         <Image src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Sunglasses Side'
                              className="absolute object-cover rounded-md"
                         />
                    </div>
                    <div className="flex justify-between">
                         <span className="font-medium">
                              Sunglasses
                         </span>
                         <span className="font-semibold">
                              $45
                         </span>
                    </div>
                    <div className="text-sm text-gray-500">UV protection sunglasses</div>
                    <button className='rounded-2xl ring-1 ring-tazzyo text-tazzyo w-max py-2 px-4 text-xs hover:bg-tazzyo hover:text-white transition-all duration-300'>Add to cart</button>
               </Link>

               <Link href="/test" className='w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]'>
                    <div className='relative w-full h-80'>
                         <Image src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Hoodie'
                              className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
                         />
                         <Image src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&auto=format&fit=crop&q=60"
                              fill sizes="25vw"
                              alt='Hoodie Back'
                              className="absolute object-cover rounded-md"
                         />
                    </div>
                    <div className="flex justify-between">
                         <span className="font-medium">
                              Hoodie
                         </span>
                         <span className="font-semibold">
                              $55
                         </span>
                    </div>
                    <div className="text-sm text-gray-500">Warm and cozy hoodie</div>
                    <button className='rounded-2xl ring-1 ring-tazzyo text-tazzyo w-max py-2 px-4 text-xs hover:bg-tazzyo hover:text-white transition-all duration-300'>Add to cart</button>
               </Link>
          </div>
     );
};

export default ProductList