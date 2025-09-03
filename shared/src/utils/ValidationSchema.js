export const sanitizeHtmlTags = () => ({
  validate: (value) =>
    !/<(\/)?[a-z][\s\S]*>/i.test(value) || 'HTML tags are not allowed.',
});

// utils/stringHelpers.js
export const stripHtmlTags = (html = '') => {
  if (!html) return '';
  return html.replace(/<[^>]+>/g, '').trim();
};

export const cleanInputSpaces = (e) => {
  let value = e.target.value;

  // Remove leading spaces
  value = value.replace(/^\s+/, '');

  // Replace multiple consecutive spaces with a single space
  value = value.replace(/\s{2,}/g, ' ');

  e.target.value = value;
};

export const ValidationSchema = {
  emailaddress: {
    required: 'Email is required',
    minLength: {
      value: 5,
      message: 'Email must be at least 5 character',
    },
    maxLength: {
      value: 150,
      message: 'Email must not exceed 150 characters',
    },
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Invalid email address',
    },
  },
  password: {
    required: 'Password is required',
    minLength: {
      value: 8,
      message: 'Password must be at least 8 characters',
    },
    maxLength: {
      value: 20,
      message: 'Password must not exceed 20 characters',
    },
    pattern: {
      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9])(?!.*\s).*$/,
      message:
        'Password must contain at least one uppercase, lowercase, number, and a special character.',
    },
  },
  firstName: {
    required: 'First name is required',
    minLength: {
      value: 2,
      message: 'First name must be at least 2 character',
    },
    maxLength: {
      value: 50,
      message: 'First name must not exceed 50 characters',
    },
    // pattern: {
    //   value: /^[a-zA-Z\s]+$/,
    //   message: 'First name can only contain letters and spaces',
    // },
  },
  surname: {
    required: 'Surname is required',
    minLength: {
      value: 2,
      message: 'Surname must be at least 2 character',
    },
    maxLength: {
      value: 50,
      message: 'Surname must not exceed 50 characters',
    },
    // pattern: {
    //   value: /^[a-zA-Z\s]+$/,
    //   message: 'Surname can only contain letters and spaces',
    // },
  },

  timeSheetInitials: {
    required: 'Timesheet initials are required',
    minLength: {
      value: 2,
      message: 'Timesheet initials must be at least 2 character',
    },
    maxLength: {
      value: 10,
      message: 'Timesheet initials may have a maximum of 10 characters.',
    },
  },

  hourlyRate: {
    required: 'Hourly rate is required',
    pattern: {
      value: /^\d+(\.\d{1,2})?$/,
      message: 'Please enter a valid hourly rate (e.g., 500 or 500.50)',
    },
    min: {
      value: 1,
      message: 'Hourly rate must be a positive number',
    },

    maxLength: {
      value: 9999,
      message: 'Hourly rate may have a maximum of 9999 characters.',
    },
  },
  targetHours: {
    required: 'Target hours is required',
    pattern: {
      value: /^\d+$/,
      message: 'Please enter a valid number for target hours',
    },
    min: {
      value: 1,
      message: 'Target hours must be a positive number',
    },
    maxLength: {
      value: 150,
      message: 'Target hours may have a maximum of 150 characters.',
    },
  },

  // billableHours: {
  //   required: 'billableHours  is required',
  //   pattern: {
  //     value: /^\d+$/,
  //     message: 'Please enter a valid number for billableHours ',
  //   },
  //   min: {
  //     value: 0,
  //     message: 'billableHours  must be a positive number',
  //   },
  // },

  clientName: {
    required: 'Client name is required',
    minLength: {
      value: 3,
      message: 'Client name must be at least 3 characters',
    },
    maxLength: {
      value: 100,
      message: 'Client name must not exceed 100 characters',
    },
    // pattern: {
    //   value: /^[a-zA-Z\s]+$/,
    //   message: 'Client name can only contain letters and spaces',
    // },
  },

  notes: {
    maxLength: {
      value: 500,
      message: 'Notes must not exceed 500 characters',
    },
  },
  description: {
    required: 'Description is required',
    minLength: {
      value: 1,
      message: 'Description must be at least 1 characters',
    },
    maxLength: {
      value: 1000,
      message: 'Description must not exceed 1000 characters',
    },
    ...sanitizeHtmlTags(),
  },

  billableHours: {
    required: 'Billable hours is required',
    pattern: {
      value: /^\d+(\.\d{1,2})?$/,
      message: 'Enter a valid number (e.g., 4 or 4.5)',
    },
    min: {
      value: 1,
      message: 'Billable hours must be a positive number',
    },
    max: {
      value: 150,
      message: 'Billable hours can not be more than 150',
    },
  },

  assignTo: {
    required: 'Assignee is required',
    // pattern: {
    //   value: /^[a-zA-Z\s]+$/,
    //   message: 'Name can only contain letters and spaces',
    // },
    minLength: {
      value: 2,
      message: 'Name must be at least 2 characters',
    },
    maxLength: {
      value: 50,
      message: 'Name must not exceed 50 characters',
    },
  },
  approval: {
    required: 'Approval is required',
    min: {
      value: 0,
      message: 'Approval must be a positive number',
    },
  },

  estimate: {
    minLength: {
      value: 5,
      message: 'Estimate must be a 5-digit number',
    },
  },
  invoice: {
    minLength: {
      value: 5,
      message: 'Invoice must be a 5-digit number',
    },
  },

  loggedHours: {
    required: 'Logged hours are required',
    pattern: {
      value: /^\d+$/,
      message: 'Please select valid logged hours',
    },
    min: {
      value: 1,
      message: 'Logged hours must be a positive number',
    },
    max: {
      value: 150,
      message: 'Logged hours can not be more than 150',
    },
  },

  date: {
    required: 'Date is required',
    validate: (value) =>
      !value || isNaN(new Date(value).getTime()) ? 'Invalid date format' : true,
  },

  descriptionLog: {
    maxLength: {
      value: 800,
      message: 'Description must not exceed 800 characters',
    },
    ...sanitizeHtmlTags(),
  },
  MembersList: {
    required: 'Member is required',
  },

  projectTitle: {
    required: 'project title  is required',
    minLength: {
      value: 2,
      message: 'project title must be at least 2 characters',
    },
    maxLength: {
      value: 100,
      message: 'project title must not exceed 100 characters',
    },
  },

  poNumber: {
    // required: 'Purchase Order Number is required',
    minLength: {
      value: 3,
      message: 'Purchase Order Number must be at least 3 characters',
    },
    maxLength: {
      value: 100,
      message: 'Purchase Order Number must not exceed 100 characters',
    },
  },

  brief: {
    minLength: {
      value: 3,
      message: 'brief must be at least 3 characters',
    },
    maxLength: {
      value: 100,
      message: 'brief must not exceed 100 characters',
    },
  },
};
