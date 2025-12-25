import React from 'react'

function Button3({icon ,dest}) {
  console.log('btn3')
  return (
 <a href={dest} target='_blanck' className='lg:px-4 px-2 py-2 rounded-2xl text-[#A09BE4FF] text-lg lg:text-xl xl:text-2xl bg-gradient-to-r from-[#6149F94D] to-[#170246DB] '>{icon}</a>
  )
}

export default React.memo(Button3)
