import React from 'react'
import AdminSidebar from '../../components/AdminSidebar'
import AdminHeader from '../../components/AdminHeader'

const FileManagement = () => {
  return (
    <div>
      <AdminSidebar/>
      <AdminHeader />

      <div className="ml-64 mt-16 p-6">
        <h1 className="text-2xl font-bold">Welcome to Admin File Management</h1>
      </div>
    </div>
  )
}

export default FileManagement;