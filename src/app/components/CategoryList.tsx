"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useEffect } from "react";

const CategoryList = () => {
     const scrollRef = useRef<HTMLDivElement>(null);
     const isDown = useRef(false);
     const startX = useRef(0);
     const scrollLeft = useRef(0);

     useEffect(() => {
          const scrollContainer = scrollRef.current;
          if (!scrollContainer) return;

          const handleMouseDown = (e: MouseEvent) => {
               isDown.current = true;
               scrollContainer.classList.add('cursor-grabbing');
               startX.current = e.pageX - scrollContainer.offsetLeft;
               scrollLeft.current = scrollContainer.scrollLeft;
          };

          const handleMouseLeave = () => {
               isDown.current = false;
               scrollContainer.classList.remove('cursor-grabbing');
          };

          const handleMouseUp = () => {
               isDown.current = false;
               scrollContainer.classList.remove('cursor-grabbing');
          };

          const handleMouseMove = (e: MouseEvent) => {
               if (!isDown.current) return;
               e.preventDefault();
               const x = e.pageX - scrollContainer.offsetLeft;
               const walk = (x - startX.current) * 2;
               scrollContainer.scrollLeft = scrollLeft.current - walk;
          };

          scrollContainer.addEventListener('mousedown', handleMouseDown);
          scrollContainer.addEventListener('mouseleave', handleMouseLeave);
          scrollContainer.addEventListener('mouseup', handleMouseUp);
          scrollContainer.addEventListener('mousemove', handleMouseMove);

          return () => {
               scrollContainer.removeEventListener('mousedown', handleMouseDown);
               scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
               scrollContainer.removeEventListener('mouseup', handleMouseUp);
               scrollContainer.removeEventListener('mousemove', handleMouseMove);
          };
     }, []);

     const categories = [
          { id: 1, name: "Women's Fashion", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop&q=60", slug: "womens-fashion" },
          { id: 2, name: "Men's Fashion", image: "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=600&auto=format&fit=crop&q=60", slug: "mens-fashion" },
          { id: 3, name: "Electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&auto=format&fit=crop&q=60", slug: "electronics" },
          { id: 4, name: "Home & Garden", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=60", slug: "home-garden" },
          { id: 5, name: "Sports & Outdoors", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&auto=format&fit=crop&q=60", slug: "sports-outdoors" },
          { id: 6, name: "Beauty & Health", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&auto=format&fit=crop&q=60", slug: "beauty-health" },
          { id: 7, name: "Kids & Toys", image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600&auto=format&fit=crop&q=60", slug: "kids-toys" },
          { id: 8, name: "Books & Media", image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&auto=format&fit=crop&q=60", slug: "books-media" },
          { id: 9, name: "Automotive", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&auto=format&fit=crop&q=60", slug: "automotive" },
          { id: 10, name: "Food & Beverages", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&auto=format&fit=crop&q=60", slug: "food-beverages" }
     ];

     return (
          <div className="px-4 overflow-hidden">
               <div 
                    ref={scrollRef}
                    className="flex gap-4 md:gap-8 overflow-x-scroll scrollbar-hide cursor-grab select-none"
                    style={{ scrollBehavior: 'auto' }}
               >
                    {categories.map((category) => (
                         <Link 
                              key={category.id}
                              href={`/list?cat=${category.slug}`} 
                              className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/4 xl:w-1/6"
                              onDragStart={(e) => e.preventDefault()}
                         >
                              <div className="relative bg-slate-100 w-full h-96 hover:shadow-lg transition-shadow duration-300">
                         <Image 
                                        src={category.image}
                                        alt={category.name}
                              width={600}
                              height={384}
                              sizes="20vw" 
                                        className="object-cover w-full h-full rounded-lg"
                         />
                    </div>
                              <h1 className="mt-8 font-light text-xl tracking-wide text-center">
                                   {category.name}
                              </h1>
                    </Link>
                    ))}
               </div>
          </div>
     )
}

export default CategoryList;