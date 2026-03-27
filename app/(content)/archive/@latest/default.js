import NewsList from '@/components/news-list';
import { getLatestNews } from '@/lib/news'
import React from 'react'

const newsPage = () => {
    const latestNews = getLatestNews();
  return (
    <div>
      <h2>Latest news</h2>
      <NewsList news={latestNews}/>
    </div>
  )
}

export default newsPage
