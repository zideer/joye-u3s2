export const categories = {
  family: { label: '家庭温情', color: '#B98A3E', soft: '#FBF0D7' },
  school: { label: '校园日常', color: '#4F7FA6', soft: '#E8F1F8' },
  friendship: { label: '友情故事', color: '#B56C67', soft: '#FAE8E5' },
  growth: { label: '成长挑战', color: '#5F7A57', soft: '#EDF2E8' },
  imagination: { label: '奇思妙想', color: '#7C649C', soft: '#F1EAF7' },
  emotion: { label: '情绪花园', color: '#A97B48', soft: '#F8EEDF' },
  season: { label: '季节节日', color: '#5E8B7D', soft: '#E9F2EF' },
  science: { label: '科学与发现', color: '#3F6B8A', soft: '#E4EEF5' }
};

export const categoryList = Object.entries(categories).map(([key, value]) => ({
  key,
  ...value
}));
