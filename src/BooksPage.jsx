import { useState } from 'react';
import { Link } from 'react-router-dom';
export default function BooksPage() {
  const [books, setBooks] = useState([])
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [summary, setSummary] = useState('')
  //清空搜索框
  function clear() {
    setTitle('')
    setAuthor('')
    setSummary('')
  }
  //删除图书
  async function delBook(id) {
    const res = await fetch(`/api/books/${id}`, {
      method: 'DELETE',
      credentials: 'include'
    })
    try {

      if (!res.ok) {
        alert(`您的网络罢工了！`)
        console.log(res)
        return
      }
      const data = await res.json()
      if (data.code !== 200) {
        alert(data.msg)
        return
      } else {
        alert("删除成功！")
        getBooks()//删除成功后重新获取一遍列表
      }
    }
    catch (err) {
      console.error(err)
      alert('删除失败')
    }
  }
  async function getBooks() {
    try {
      const params = new URLSearchParams()
      // 把查询条件转化成URL查询字符串，拼接到url中
      if (title) params.append('title', title)
      if (author) params.append('author', author)
      if (summary) params.append('summary', summary)
      const res = await fetch(`/api/books?${params.toString()}`, {
        credentials: 'include' // 发送cookie需设置credentials为include(解决跨域问题)
      }
      )
      if (!res.ok) {
        alert(`请求失败`)
        console.log(res)
        return
      }
      const data = await res.json()
      console.log('编辑接口返回：', data)
      if (data.code !== 200) {
        alert(data.msg)
        return
      }
      setBooks(data.data)
    } catch (err) {
      console.error(err)
    }
  }
  return (
    <div>
      <h1>图书列表</h1>
      <input
        placeholder='按书名查询'
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        placeholder="按作者查询"
        value={author}
        onChange={e => setAuthor(e.target.value)}
      />
      <input placeholder="按简介查询"
        value={summary}
        onChange={e => setSummary(e.target.value)}
      />
      <button onClick={getBooks}>查询图书</button>
      <button onClick={clear}>清空</button>
      <ul>
        {
          books.map(book => (<li key={book.id}>
            {book.title},{book.author},{book.summary}
            <button onClick={delBook(book.id)}>删除</button>
            {/* 注意此处的语法 */}
            <Link to={`/books/edit/${book.id}`} >修改</Link>
          </li>))
        }
      </ul>
    </div>
  )
}