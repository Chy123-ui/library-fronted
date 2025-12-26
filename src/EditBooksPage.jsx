import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function EditBookSPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [summary, setSummary] = useState('')
  useEffect(() => {
    async function getBook() {
      try {
        const res = await fetch(`/api/books/${id}`, {
          credentials: 'include'
        })
        if (!res.ok) {
          alert('您的网络罢工了！')
          console.log(res)
          return
        } const data = await res.json()
        console.log('编辑接口返回：', data)
        if (data.code !== 200) {
          alert(data.msg || '获取失败')
          return
        }//自己筛选一下
        const list = data.data
        const book = list.find(item => item.id === id)
        if (!book) {
          alert('没有找到这本书')
          return
        }
        setTitle(book.title)
        setAuthor(book.author)
        setSummary(book.summary)
      }
      catch (err) {
        alert('网络错误')
        console.log(err)
        return
      }


    }
    getBook()
  }, [id])
  async function addBook() {
    try {
      const res = await fetch(`/api/books/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title,
          author,
          summary
        }),
        credentials: 'include'
      })
      if (!res.ok) {
        alert('您的网络罢工了！')
        console.log(res)
        return
      }
      const data = await res.json()
      if (data.code !== 200) {
        alert(data.msg || '修改失败')
        return
      } else {
        alert('修改成功')
        navigate('/books')
      }
    } catch (err) {
      console.log(err)
      alert('网络错误')
      return
    }
  }
  return (
    <>
      <h2>修改图书</h2>
      <input placeholder='书名' value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder='作者' value={author} onChange={e => setAuthor(e.target.value)} />
      <input placeholder='简介' value={summary} onChange={e => setSummary(e.target.value)} />
      <button onClick={addBook}>点击修改</button>
    </>
  )
}