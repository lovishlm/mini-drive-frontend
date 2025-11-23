import React from 'react'

export default function FileCard({ file, onDelete, onRequest, onOpen }) {
  return (
    <div className="file-card">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <div style={{fontWeight:600}}>{file.filename}</div>
          <div className="small">Owner: {file.ownerEmail}</div>
          <div className="small">Uploaded: {new Date(file.createdAt).toLocaleString()}</div>
        </div>
      </div>
      <div style={{display:'flex',gap:8,marginTop:8}}>
        <a className="link" href={`http://localhost:5000${file.url}`} target="_blank" rel="noreferrer" onClick={onOpen}>Open</a>
        <button className="btn" onClick={() => onDelete(file.id)}>Delete</button>
        <button className="btn" onClick={() => onRequest(file.id)}>Request Access</button>
      </div>
    </div>
  )
}
