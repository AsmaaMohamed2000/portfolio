import React from 'react'
function Button2({props,icon ,dest }) {
  console.log('btn2')

  return (
   <a  href={dest} style={{boxShadow:'1px 1px   40px #160380FF'}}  className='lg:px-5 px-4 flex lg:rounded-3xl rounded-2xl cursor-pointer items-center gap-3 lg:gap-5 text-sm xl:text-xl lg:text-lg text-[#CFCBD2FF]  py-3 bg-[#000024FF] '><span>{icon}</span> {props}</a>
  )
}

export default React.memo(Button2)
