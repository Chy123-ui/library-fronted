import { useNavigate } from "react-router-dom"
import { useState } from "react"
export default function Login() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const Navigate = useNavigate()
  async function login() {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password }),
        credentials: 'include'
      })
      if (!res.ok) {
        alert('用户名或密码错误')
        return
      }
      const data = await res.json()
      if (data.code === 200) {
        alert(data.msg)
        Navigate("/books")
      } else {
        alert(data.msg || '登录失败')
        return
      }
    }
  catch (err) {
    alert("网络错误，请稍后再试")
    console.error(err)
    return
  }}
  return (
    <div>
      <h1>登录</h1>
      <input type="text" placeholder="用户名" value={username} onChange={e => setUsername(e.target.value)} />
      <input type="text" placrholder='密码' value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={login}>登录</button>
    </div>
  )
}