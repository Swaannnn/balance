import { useState } from 'react'
import Dashboard from '../components/Dashboard'
import Menu from './Menu'

const Home = () => {
    const [menuOpen, setMenuOpen] = useState(true)

    return (
        <div className="flex">
            <Menu open={menuOpen} />
            <Dashboard setOpenMenu={setMenuOpen} />
        </div>
    )
}

export default Home
