import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Project1 from './Project1.jsx';
import Project2 from './Project2.jsx';
import Project3 from './Project3.jsx';
import Project4 from './Project4.jsx';
import Project5 from './Project5.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Project1 />
    <Project2 />
    <Project3 />
    <Project4 />
    <Project5 />  
  </StrictMode>,
)
