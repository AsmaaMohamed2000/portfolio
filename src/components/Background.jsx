import React from 'react'
import LightBlob from './LightBlob'

function Background() {
  console.log('backkkkk')
  return (
    <div className=' fixed z-0 inset-0 bg-[#0D0017FF]'>
      <LightBlob top={'top-[70px]'} bg={'bg-[#6366f1]'} colorShadow={'#6366f1'} left={'left-[100px]'}/>
       <LightBlob top={'bottom-[10px]'} bg={'bg-[#3b82f6]'} colorShadow={'#3b82f6'} left={'left-[100px]'}/>
        <LightBlob top={'bottom-[10px]'}  left={'right-[100px]'}  bg={'bg-[#73D9F5FF]'} colorShadow={'#6B0BB5FF'}/>
         <LightBlob top={'top-[70px]'} left={'right-[100px]'}  bg={'bg-[#A695E9FF]'} colorShadow={'#94019EFF'}/>
           <LightBlob top={'top-1/3'} left={'right-1/2'}  bg={'bg-[#034532FF]'} colorShadow={'#0A9E74FF'}/>
    </div>
  )
}

export default Background
