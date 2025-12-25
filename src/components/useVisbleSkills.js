import { useState,useEffect, useCallback } from 'react';


export default function useVisbleSkills(){
const [count,setcount]=useState(4)
const updateskills=useCallback(()=>{
    const w=window.innerWidth
    setcount(prev=>{
        let newCount=4
 if(w>=1280) newCount=10
         else if(w>=640)newCount=8
           else if(w>=440) newCount=6
            if(prev !==  newCount) return newCount
    return prev
    })
   
   

},[])
useEffect(()=>{
updateskills()
window.addEventListener('resize' ,updateskills)
return ()=> window.removeEventListener('resize' ,updateskills)
},[updateskills])


return count
}