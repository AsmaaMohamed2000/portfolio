import React from 'react'

function Button1({props}) {
  console.log('btn1')
  return (
  <button className='text-[#728DD2FF] lg:px-4 px-3 sm:mt-5 lg:mt-3 mt-2 rounded-xl lg:rounded-xl text-sm lg:text-lg me-4  py-2  bg-gradient-to-r from-[#6149F94D] to-[#170246DB]'>{props}</button>
  )
}

export default React.memo(Button1)
