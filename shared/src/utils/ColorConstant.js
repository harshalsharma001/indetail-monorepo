export const STATUS_COLORS = {
  PENDING: '#E0F2F9',
  IN_PROGRESS: '#EAEAEA',
  COMPLETED: '#E6EFB5',
  INVOICED: '#CFDEE5',
  PROJECT_BAR: '#2489B3',
  PROGRESS_BAR: '#2489B3',
  WEEKEND_BAR_COLOR: '#F39200',
  WEEKDAYS_BAR_COLOR: '#2489B3',
};

// Utility function to get color dynamically
export const getStatusColor = (status) => STATUS_COLORS[status] || '#000000';
