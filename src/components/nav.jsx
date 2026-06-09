import React from 'react'
import { Link } from 'react-router-dom'
function Nav() {
    return (
    <div>
        <Link to="/Home">Home</Link>
        <Link to="/Count">Counter</Link>
        <Link to="/Profile">Profile</Link>



    </div>
    )
}

export default Nav
