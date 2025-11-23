import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api, { setUserHeader } from '../services/api'

export default function SharePage(){
  const { id } = useParams()
  const [user] = useState(JSON.parse(localStorage.getItem('mini_drive_user') || 'null'))
  const [file, setFile] = useState(null)
  const [requests, setRequests] = useState([])

  useEffect(()=> {
    setUserHeader(user)
    fetchFile()
  }, [])

  const fetchFile = async () => {
    try {
      const res = await api.get(`/files/${id}`)
      setFile(res.data)
      setRequests(res.data.requests || [])
    } catch(e) {
      alert('Failed to load')
    }
  }

  const requestAccess = async () => {
    try {
      await api.post(`/files/${id}/request`)
      alert('Requested access')
      fetchFile()
    } catch(e) {
      alert('Request failed')
    }
  }

  const grant = async (requestId, access) => {
    try {
      await api.post(`/files/${id}/grant`, { requestId, access })
      alert('Granted')
      fetchFile()
    } catch(e) {
      alert('Grant failed')
    }
  }

  if (!file) return <div className="card">Loading...</div>

  const isOwner = user && user.email === file.ownerEmail

  return (
    <div>
      <div className="card">
        <h3>{file.filename}</h3>
        <div className="small">Owner: {file.ownerEmail}</div>
        <div style={{marginTop:10}}>
          <a className="link" href={`http://localhost:5000${file.url}`} target="_blank" rel="noreferrer">Open file</a>
        </div>
      </div>

      {!isOwner && (
        <div className="card">
          <button className="button" onClick={requestAccess}>Request Access</button>
        </div>
      )}

      {isOwner && (
        <div className="card">
          <h4>Access Requests</h4>
          {requests.length === 0 && <div className="small">No requests</div>}
          {requests.map(r => (
            <div key={r.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'8px 0'}}>
              <div>
                <div className="small">{r.fromEmail}</div>
                <div className="small">Status: {r.status}</div>
              </div>
              {r.status === 'pending' && (
                <div style={{display:'flex',gap:8}}>
                  <button className="btn" onClick={()=>grant(r.id,'view')}>Grant View</button>
                  <button className="btn" onClick={()=>grant(r.id,'edit')}>Grant Edit</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
