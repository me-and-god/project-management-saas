import { BellRing, User } from "lucide-react"
import Link from "next/link"


const Header = () => {
  return (
    <header className='flex justify-between h-15 '>
        <div>

        </div>
        <div className="flex items-center gap-10 mr-20">
          <BellRing className="hover:animate-bounce" fill=""/>
            <Link href={''} className=" hover:scale-115">
              <User className="border-cyan-300 border bg-gray-500 rounded-full w-8 h-8"/>
            </Link>
        </div>
    </header>
  )
}

export default Header