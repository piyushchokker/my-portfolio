import { create } from 'zustand';
import experiencesData from '../data/experiences.json';
import { fetchPortfolioSection } from '../../lib/api';

const useExperiencesStore = create((set) => ({
  experiences: experiencesData,
  loadExperiences: async () => {
    const { items } = await fetchPortfolioSection('experiences');
    if (items.length) set({ experiences: items.map((item) => ({ id: item.id, ...item.payload })) });
  }
}));

export default useExperiencesStore; 
