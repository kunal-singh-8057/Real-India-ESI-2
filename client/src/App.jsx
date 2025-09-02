import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from '../src/Components/Home'
import Signup from '../src/Components/Signup'
import Login from '../src/Components/Login'
import Dashboard from './Components/Dashboard'
import Projects from '../src/Components/Project'
import Blogs from '../src/Components/Blogs'
import Admine from '../src/Components/Admine'
import About from './Components/About'
import ViewBlogs from './Components/ViewBlogs'
import AdmineBoard from './Components/AdmineBoard'

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Signup/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/blogs' element={<Blogs/>}></Route>
      <Route path='/project' element={<Projects/>}></Route>
      <Route path='/dashboard' element={<Dashboard/>}></Route>
      <Route path='/home' element={<Home/>}></Route>
      <Route path='/admine' element={<Admine/>}></Route> 
      <Route path='/about' element={<About/>}></Route>
      <Route path='/viewblogs/:id' element={<ViewBlogs/>}></Route>
      <Route path='/admineboard' element={<AdmineBoard/>}></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App