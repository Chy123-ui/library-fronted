
import { BrowserRouter as Router, Route, Link, Routes } from 'react-router-dom'
import Login from './Login'
import Layout from './Layout'
import BooksLayout from './BooksLayout'
import BooksPage from './BooksPage'
import AddBooksPage from './AddBooksPage'
import EditBooksPage from './EditBooksPage'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        {/* Route：定义“地址-组件”的对应关系 */}
        {/* path：匹配的地址；element：要显示的组件 */}

        {/* 系统壳 */}
        <Route path="/" element={<Layout />}>
          {/* 默认登录页 */}
          <Route index element={<Login />} />
          {/* 图书模块-功能入口 */}
          <Route path='books' element={<BooksLayout />}>
            <Route path="get" element={<BooksPage />} />
            <Route path='add' element={<AddBooksPage />} />
            <Route path="edit/:id" element={<EditBooksPage />} />
          </Route>
        </Route>

      </Routes>
    </Router>
  )
}

export default App
