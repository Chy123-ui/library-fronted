import { BrowserRouter as Router, Route, Link, Routes, useNavigate } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import { useState, useEffect } from 'react'
export default function BooksLayout() {
  const [isLogin, setIsLogin] = useState(false)
  const navigate = useNavigate()
  useEffect(() => {
    async function checkLogin() {
      try {
        const res = await fetch('/api/books', {
          credentials: 'include'
        })
        if (!res.ok){
        alert('您的网络罢工了！')
        console.log(res)
        return
      }
        const data = await res.json()
        if (data.code === 401) {
          navigate('/', { replace: true })
          //该跳转操作不会中断函数执行
          return
        }
      } catch (err) {
        console.error(err)
      }
      finally {
        setIsLogin(true)
      }
    }
    checkLogin()

  })
  if (!isLogin) {
    return null // （优化操作）确认登陆状态，登录后才能渲染页面
  }
  return (
    <div>
      <Link to='get'>查询图书</Link>
      <Link to="add">新增图书</Link>
      <Outlet />
    </div>
  )
}