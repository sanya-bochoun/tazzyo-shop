import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const ProductNew = () => {
     const newProducts = [
          {
               id: 1,
               name: "Wireless Headphones",
               price: 149,
               description: "High-quality wireless headphones",
               frontImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60",
               backImage: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&auto=format&fit=crop&q=60",
               slug: "wireless-headphones"
          },
          {
               id: 2,
               name: "Smart Watch",
               price: 299,
               description: "Latest smartwatch with health tracking",
               frontImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=60",
               backImage: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=60",
               slug: "smart-watch"
          },
          {
               id: 3,
               name: "Leather Boots",
               price: 185,
               description: "Premium leather boots for winter",
               frontImage: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5e?w=600&auto=format&fit=crop&q=60",
               backImage: "https://images.unsplash.com/photo-1608256246200-53e8b47b9413?w=600&auto=format&fit=crop&q=60",
               slug: "leather-boots"
          },
          {
               id: 4,
               name: "Yoga Mat",
               price: 39,
               description: "Non-slip yoga mat for exercise",
               frontImage: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&auto=format&fit=crop&q=60",
               backImage: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&auto=format&fit=crop&q=60",
               slug: "yoga-mat"
          },
          {
               id: 5,
               name: "Gaming Keyboard",
               price: 129,
               description: "Mechanical gaming keyboard with RGB",
               frontImage: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=60",
               backImage: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&auto=format&fit=crop&q=60",
               slug: "gaming-keyboard"
          },
          {
               id: 6,
               name: "Coffee Maker",
               price: 89,
               description: "Automatic drip coffee maker",
               frontImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=60",
               backImage: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=60",
               slug: "coffee-maker"
          },
          {
               id: 7,
               name: "Bluetooth Speaker",
               price: 79,
               description: "Portable wireless speaker",
               frontImage: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop&q=60",
               backImage: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=60",
               slug: "bluetooth-speaker"
          },
          {
               id: 8,
               name: "Winter Jacket",
               price: 159,
               description: "Warm winter jacket with hood",
               frontImage: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=60",
               backImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&auto=format&fit=crop&q=60",
               slug: "winter-jacket"
          }
     ];

     return (
          <div className='mt-12 flex gap-x-8 gap-y-16 justify-between flex-wrap'>
               {newProducts.map((product) => (
                    <Link 
                         key={product.id}
                         href={`/product/${product.slug}`} 
                         className='w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]'
                    >
                         <div className='relative w-full h-80'>
                              <Image 
                                   src={product.frontImage}
                                   fill 
                                   sizes="25vw"
                                   alt={product.name}
                                   className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
                              />
                              <Image 
                                   src={product.backImage}
                                   fill 
                                   sizes="25vw"
                                   alt={`${product.name} Back`}
                                   className="absolute object-cover rounded-md"
                              />
                         </div>
                         <div className="flex justify-between">
                              <span className="font-medium">
                                   {product.name}
                              </span>
                              <span className="font-semibold">
                                   ${product.price}
                              </span>
                         </div>
                         <div className="text-sm text-gray-500">{product.description}</div>
                         <button className='rounded-2xl ring-1 ring-tazzyo text-tazzyo w-max py-2 px-4 text-xs hover:bg-tazzyo hover:text-white transition-all duration-300'>
                              Add to cart
                         </button>
                    </Link>
               ))}
          </div>
     );
};

export default ProductNew
