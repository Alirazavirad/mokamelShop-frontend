import React from 'react'
import Sidebar from '../modules/p-admin/sidebar/Sidebar'
import Topbar from '../modules/p-admin/topbar/Topbar'
import styles from './adminLayout.module.css'
async function AdminLayout({children,select,dark}) {
  return (
    <div>
      <div className="d-flex">
        <Sidebar select={select}/>
        <div className={styles.ptb}>
          <Topbar dark={dark}  />
          {children}
        </div>
      </div>
    </div>
  )
}

export default AdminLayout