import Link from 'next/link'
import React from 'react'
import { DUMMY_NEWS } from '@/dummy-news'
import NewsList from '@/components/news-list'

const page = () => {
  return (
 
       <NewsList news={DUMMY_NEWS}/>
      

  )
}

export default page
