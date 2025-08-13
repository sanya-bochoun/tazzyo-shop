"use client"
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";


const Menu = () => {
     const [open, setOpen] = useState(false);


     return (
          <div className="">
               <Image
                    className="cursor-pointer"
                    src="/menu.png"
                    alt="menu" width={20} height={20}
                    onClick={() => setOpen((prev) => !prev)}
               />{
                    open && (
                         <div className="absolute bg-black text-white left-0 top-20 w-full h-[calc(100vh-80px)] flex flex-col items-center justify-center gap-8 text-xl z-10">
                              <Link href="/">Homepage</Link>
                              <Link href="/">Shop</Link>
                              <Link href="/">Deals</Link>
                              <Link href="/">About</Link>
                              <Link href="/">Contact</Link>
                              <Link href="/">Logout</Link>
                              <Link href="/">Cart</Link>
                         </div>
                    )
               }
          </div>
     );
};

export default Menu;



