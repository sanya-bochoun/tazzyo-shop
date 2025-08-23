import Link from "next/link";
import Image from "next/image";

const CategoryList = () => {
     return (
          <div className="px-4 overflow-x-scroll">
               <div className="flex gap-4 md:gap-8">
                    <Link href={'/list?cat=test'} >
                    <div className="relative bg-slate-100 w-full h-96">
                         <Image 
                              src='https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop&q=60' 
                              alt='Category' 
                              width={600}
                              height={384}
                              sizes="20vw" 
                              className="object-cover w-full h-full"
                         />
                    </div>
                    <h1>Category Name</h1>
                    </Link>
               </div>
          </div>
     )
}

export default CategoryList;