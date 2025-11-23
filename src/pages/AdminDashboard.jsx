import React, { useEffect, useState } from 'react'
import api, { setUserHeader } from '../services/api'
import FileCard from '../components/FileCard'

export default function AdminDashboard(){
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('mini_drive_user') || 'null'))
  const [files, setFiles] = useState([])

  useEffect(()=> {
    setUserHeader(user)
    fetchAll()
  }, [])

  const fetchAll = async () => {
    try {
      const res = await api.get('/files/all')
      setFiles(res.data)
    } catch(e) {
      alert('Failed to load all files')
    }
  }

  const del = async (id) => {
    if (!confirm('Delete file?')) return
    try {
      await api.delete(`/files/${id}`)
      fetchAll()
    } catch(e) {
      alert('Delete failed')
    }
  }

  return (
    <div>
      <div className="card">
        <h3>All uploaded files (admin)</h3>
        <div className="file-grid">
          {files.map(f => <FileCard key={f.id} file={f} onDelete={del} onRequest={()=>{}} onOpen={()=>{}} />)}
        </div>
      </div>
    </div>
  )
}
