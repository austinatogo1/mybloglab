import React from 'react';
import blogData from './data/blog'; 
import Header from './components/Header';
import About from './components/About';
import ArticleList from './components/ArticleList';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Task 3: Header receives name string via props */}
      <Header name={blogData.name} />
      
      {/* Task 3: About receives image URL and about paragraph text via props */}
      <About image={blogData.image} about={blogData.about} />
      
      {/* Task 3: ArticleList receives structural array of post items via props */}
      <ArticleList posts={blogData.posts} />
    </div>
  );
}

export default App;