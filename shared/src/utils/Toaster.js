'use client';
import { toast } from 'react-toastify';

export default function Toster(text, status) {
  if (status == 'success') {
    return toast.success(text, {
      autoClose: 4000,
      toastId: text,
      pauseOnFocusLoss: false,
      pauseOnHover: false,
    });
  } else if (status == 'error') {
    return toast.error(text, {
      autoClose: 4000,
      toastId: text,
      pauseOnFocusLoss: false,
      pauseOnHover: false,
    });
  }

  return null;
}

export const TOSTER_MSG = {
  COPIED_TO_CLIPBOARD: 'Copied to clipboard!',
  COPY_FAILED: 'Copy failed',
  OTP_SEND_SUCCESSFULLY: 'OTP send successfully',
  ONLY_JPG_AND_PNG_FILES_ARE_ALLOWED: 'Only JPG and PNG files are allowed',
  LOGIN_SUCCESSFULLY: 'Login successfully',
  PASSWORD_RESET_SUCCESSFULLY: 'Password reset successfully',
  SESSION_EXPIRED: 'Session expired',
  FILE_SIZE_EXCEEDS_15MB: 'File size should not exceed 15MB.',
  FREE_TRIAL_DONE:
    'Thank you for choosing our service! You can start generating testimonials right away using the app.',
  PASSWORD_CHANGED_SUCCESSFULLY: 'Password changed successfully',
  ACCOUNT_DELETED_SUCCESSFULLY: 'Account deleted successfully',
  FAILED_TO_CHANGED_PASSWORD: 'Failed to change password',
  ALLOWED_IMG: 'Only JPG, PNG and JPEG files are allowed',
  PROFILE_UPDATED_SUCCESSFULLY: 'Profile updated successfully',
  FAILED_TO_UPDATE_PROFILE: 'Failed to update profile',
  ACCOUNT_INACTIVE: 'Your account is currently inactive.',
};
