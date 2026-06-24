import SchematicComponent from '@/components/schematic/SchematicComponent'
import React from 'react'

function ManagePlan() {
  return (
    <div className='container mx-auto p-4 m:p-0'>
      <h1 className='text-2xl font-bold mb-4 my-8'>Manage Your plan</h1>

      <p className='text-gray-600 mb-8'>Manage your subscription and billing details here.</p>

      <SchematicComponent componentId='cmpn_ft5rYNXDz4R' />
    </div>
  )
}

export default ManagePlan
