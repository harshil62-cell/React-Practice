import { useState,useEffect } from "react";
export default function useLocalStorage(keyName, initialValue) {
  // Add your solution here
  const [value,setValue]=useState(()=>{
    const existingData = localStorage.getItem(keyName);
    if(existingData!==null){
        const data = JSON.parse(existingData);
        return data;
    }
    const inValue=JSON.stringify(initialValue)
    localStorage.setItem(keyName,inValue);
    return initialValue;
  });

  useEffect(() => {
  localStorage.setItem(keyName, JSON.stringify(value));
}, [keyName, value]);
  
  return [value,setValue];
  

}