import create from 'zustand'

const initial = {
  categories: [
    {
      id: 'cspm',
      title: 'CSPM Executive Dashboard',
      widgets: [
        { id: 'w1', name: 'Cloud Accounts', type: 'donut', text: 'Connected vs Not Connected' },
        { id: 'w2', name: 'Cloud Account Risk Assessment', type: 'donut', text: 'Passed / Failed / Warning' },
      ]
    },
    {
      id: 'cwpp',
      title: 'CWPP Dashboard',
      widgets: [
        { id: 'w4', name: 'Top 5 Namespace Alerts', type: 'empty', text: 'No Graph data available!' },
        { id: 'w5', name: 'Workload Alerts', type: 'empty', text: 'No Graph data available!' },
      ]
    },
    {
      id: 'registry',
      title: 'Registry Scan',
      widgets: [
        { id: 'w7', name: 'Image Risk Assessment', type: 'bar', text: 'Vulnerabilities by severity' },
        { id: 'w8', name: 'Image Security Issues', type: 'bar', text: 'Security issues summary' },
      ]
    }
  ],
  searchTerm: ''
}

const useStore = create((set, get) => ({
  ...initial,

  addWidget(categoryId, widget) {
    set(state => {
      const categories = state.categories.map(cat => {
        if (cat.id === categoryId) {
          const newWidget = {
            ...widget,
            id: 'w' + Math.floor(Math.random() * 100000),
            text: widget.text || 'Widget Text'
          };
          return { ...cat, widgets: [...cat.widgets, newWidget] };
        }
        return cat;
      });
      return { categories };
    })
  },

  removeWidget(categoryId, widgetId) {
    set(state => {
      const categories = state.categories.map(cat => {
        if (cat.id === categoryId) {
          return { ...cat, widgets: cat.widgets.filter(w => w.id !== widgetId) };
        }
        return cat;
      });
      return { categories };
    })
  },

  setSearchTerm: (term) => set({ searchTerm: term }),

  getFilteredCategories: (searchTerm) => {
    const q = searchTerm.toLowerCase();
    if (!q) return get().categories;

    return get().categories.map(cat => ({
      ...cat,
      widgets: cat.widgets.filter(w =>
        w.name.toLowerCase().includes(q) || (w.text || '').toLowerCase().includes(q)
      )
    })).filter(cat => cat.widgets.length > 0);
  }
}));

export default useStore;