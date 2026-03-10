
import { Link } from "react-router-dom"
const Navbar = () => {
  return (
    <nav className='bg-gray-900 flex justify-between items-center p-7 text-2xl'>
        <h1 className='font-bold text-4xl text-yellow-400'>Portfolio</h1>
        <ul className="flex gap-8 text-white">

        <li>
          <Link to="/" className="hover:text-gray-400">Home</Link>
        </li>

        <li>
          <Link to="/skills"className="hover:text-gray-400">Skills</Link>
        </li>

        <li>
          <Link to="/projects" className="hover:text-gray-400">Projects</Link>
        </li>

        <li>
          <Link to="/certification"className="hover:text-gray-400">Certification</Link>
        </li>

        <li>
          <Link to="/contact" className="hover:text-gray-400">Contact</Link>
        </li>
        </ul>
    </nav>
  )
}

export default Navbar