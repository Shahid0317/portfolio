import React, { useRef, useState, useEffect } from 'react'

export default function LazyImage({ src, alt='' }){
  const ref = useRef()
  const [visible, setVisible] = useState(false)

  useEffect(()=> {
    if('IntersectionObserver' in window){
      const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if(entry.isIntersecting){
            setVisible(true)
            obs.disconnect()
          }
        })
      })
      if(ref.current) obs.observe(ref.current)
      return ()=> obs.disconnect()
    } else {
      // Fallback
      setVisible(true)
    }
  }, [])

  return (
    <div ref={ref} className="lazy-image" style={{minHeight:120}}>
      {visible ? <img src={src} alt={alt} loading="lazy" /> : <div className="image-placeholder">Loading image...</div>}
    </div>
  )
}
