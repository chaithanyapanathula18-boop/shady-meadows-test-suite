export const ADMIN_CREDENTIALS = {
  valid: { username: 'admin', password: 'password' },
  invalid: { username: 'wronguser', password: 'wrongpassword' },
};

export const CONTACT_FORM = {
  valid: {
    name: 'Jane Tester',
    email: 'jane.tester@example.com',
    phone: '01234567890',
    subject: 'Test booking enquiry',
    message: 'I would like to book a room for two nights in January. Please let me know availability.',
  },
  missingName: {
    name: '',
    email: 'test@example.com',
    phone: '01234567890',
    subject: 'No name test',
    message: 'This submission has no name.',
  },
  invalidEmail: {
    name: 'Bad Email User',
    email: 'not-an-email',
    phone: '01234567890',
    subject: 'Invalid email test',
    message: 'This submission has an invalid email.',
  },
};

export const EXPECTED = {
  pageTitle: /restful-booker-platform/i,
  brandName: 'Shady Meadows B&B',
  adminUrlPattern: /\/admin/,
  adminRoomsUrlPattern: /\/admin\/rooms/,
  adminMessagesUrlPattern: /\/admin\/message/,
};
