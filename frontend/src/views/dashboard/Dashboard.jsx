import React from 'react'
import { CCard, CCardBody, CCardHeader, CCol, CContainer, CRow } from '@coreui/react'

const Dashboard = () => {
  return (
    <CContainer fluid>
      <CRow>
        <CCol xs={12}>
          <CCard className="mb-4">
            <CCardHeader>
              <strong>Dashboard</strong>
            </CCardHeader>
            <CCardBody>
              <h4>Welcome!</h4>
              <p className="mb-0">
                Your CoreUI React application has been set up successfully.
              </p>
              <p className="mt-3 mb-0">
                Start building your dashboard by adding cards, charts, tables, and data from
                your Laravel APIs.
              </p>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </CContainer>
  )
}

export default Dashboard