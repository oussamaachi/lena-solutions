import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

import Accueil from './pages/Accueil';
import APropos from './pages/APropos';
import Expertises from './pages/Expertises';
import ExpertiseStrategie from './pages/ExpertiseStrategie';
import ExpertiseBilanCarbone from './pages/ExpertiseBilanCarbone';
import ExpertiseRSE from './pages/ExpertiseRSE';
import ExpertisePerformance from './pages/ExpertisePerformance';
import ExpertiseFinancement from './pages/ExpertiseFinancement';
import ExpertiseSensibilisation from './pages/ExpertiseSensibilisation';
import Projets from './pages/Projets';
import Blog from './pages/Blog';
import BlogArticle from './pages/BlogArticle';
import Contact from './pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Accueil />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/expertises" element={<Expertises />} />
          <Route path="/expertises/strategie-climat" element={<ExpertiseStrategie />} />
          <Route path="/expertises/bilan-carbone" element={<ExpertiseBilanCarbone />} />
          <Route path="/expertises/rse-esg" element={<ExpertiseRSE />} />
          <Route path="/expertises/performance-energetique" element={<ExpertisePerformance />} />
          <Route path="/expertises/financement" element={<ExpertiseFinancement />} />
          <Route path="/expertises/sensibilisation" element={<ExpertiseSensibilisation />} />
          <Route path="/projets" element={<Projets />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogArticle />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
