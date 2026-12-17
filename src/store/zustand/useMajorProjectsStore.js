import { create } from 'zustand';
import majorProjectsData from '../data/majorProjects.json';
import { fetchPortfolioSection } from '../../lib/api';

const useMajorProjectsStore = create((set) => ({
  majorProjects: majorProjectsData,
  loadMajorProjects: async () => {
    const { items } = await fetchPortfolioSection('major_projects');
    if (items.length) set({ majorProjects: items.map((item) => ({ id: item.id, ...item.payload })) });
  }
}));

export default useMajorProjectsStore; 
