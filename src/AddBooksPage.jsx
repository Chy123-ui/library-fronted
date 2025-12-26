import { useState } from 'react';
export default function AddBooksPage() {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [summary, setSummary] = useState('')

  async function addBook() {
    try {
      const res = await fetch('/api/books', {
        method: 'POST',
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
      if (!res.ok){
        alert('您的网络罢工了！')
        console.log(res)
        return
      }
      const data = await res.json()
      if (data.code !== 200) {
        alert(data.msg || '添加失败')
        return
      }else {
        alert('添加成功')
      }
    } catch (err) {
      console.log(err)
      alert('网络错误')
      return
    }
  }
  return (
    <>
      <h2>新增图书</h2>
      <input placeholder='书名' value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder='作者' value={author} onChange={e => setAuthor(e.target.value)} />
      <input placeholder='简介' value={summary} onChange={e => setSummary(e.target.value)} />
      <button onClick={addBook}>创建图书</button>
    </>
  )
}