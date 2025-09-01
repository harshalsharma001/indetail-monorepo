import React from 'react';
import { Icon } from '@iconify/react';
import { ValidationSchema } from '../utils/ValidationSchema';
import { validationFieldMsg } from '../commonFunction/CommonFunction.jsx';

export const TextInput = ({
  label,
  RegisterName,
  register,
  formState,
  onChange,
  placeholder,
  type,
  isDisableInput,
  notRequired,
  validationRules = {},
  isIconShow,
  theme = 'dark', // Add theme prop with default "dark"
}) => {
  // Filter function to allow only digits
  // const handleKeyDown = (e) => {

  //   if (type === "password" && e.key === " ") {
  //     e.preventDefault();
  //   }

  //   if (type === "number") {
  //     const allowedKeys = ["Backspace", "ArrowLeft", "ArrowRight", "Tab"];
  //     if (!/^[0-9]$/.test(e.key) && !allowedKeys.includes(e.key)) {
  //       e.preventDefault();
  //     }
  //   }
  // };

  const handleKeyDown = (e) => {
    // Prevent leading space only (first character)
    if (
      type === 'text' &&
      e.key === ' ' &&
      e.currentTarget.selectionStart === 0
    ) {
      e.preventDefault();
    }

    // Block spaces for password fields completely
    if (type === 'password' && e.key === ' ') {
      e.preventDefault();
    }

    // Allow only numbers for number input
    if (type === 'number') {
      const allowedKeys = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Tab'];
      if (!/^[0-9]$/.test(e.key) && !allowedKeys.includes(e.key)) {
        e.preventDefault();
      }
    }
  };

  // Theme-based styling
  const labelStyles =
    theme === 'light'
      ? 'text-[13px] font-medium text-black mb-[6px]'
      : 'text-[16px] font-medium text-[#ffffff] mb-[6px]';

  const inputContainerStyles =
    theme === 'light'
      ? 'w-full h-[38px] bg-white rounded-[4px] flex items-center px-[12px]'
      : '';

  const inputStyles =
    theme === 'light'
      ? 'w-full bg-transparent text-[13px] font-medium text-black outline-none placeholder:text-[13px] placeholder:font-medium placeholder:text-gray-600'
      : 'w-full pb-[8px] pr-[40px] text-[15px] font-normal text-[#d9d9d9] m-[0] placeholder:text-[15px] placeholder:font-normal placeholder:text-[#d9d9d9] border-b-[1px] border-b-[#7993b8]';

  return (
    <div className="relative">
      <p
        className={labelStyles}
        style={
          theme === 'light'
            ? {
                fontFamily:
                  'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
              }
            : {}
        }
      >
        {label}
      </p>

      {theme === 'light' ? (
        <div className={inputContainerStyles}>
          <input
            className={inputStyles}
            style={{
              fontFamily:
                'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
            }}
            disabled={isDisableInput}
            name={RegisterName}
            id={RegisterName}
            type={type === 'number' ? 'text' : type}
            placeholder={placeholder}
            onKeyDown={handleKeyDown}
            {...register(RegisterName, {
              ...ValidationSchema[notRequired ? '' : RegisterName],
              ...validationRules,
              onChange: (e) => {
                e.target.value = e.target.value.replace(/^\s+/, '');
                onChange && onChange(e);
              },
            })}
          />
        </div>
      ) : (
        <input
          className={inputStyles}
          disabled={isDisableInput}
          name={RegisterName}
          id={RegisterName}
          type={type === 'number' ? 'text' : type}
          placeholder={placeholder}
          onKeyDown={handleKeyDown}
          {...register(RegisterName, {
            ...ValidationSchema[notRequired ? '' : RegisterName],
            ...validationRules,
            onChange: onChange,
          })}
        />
      )}

      {isIconShow ? (
        <Icon
          icon="bitcoin-icons:verify-outline"
          width="30"
          height="30"
          color="#62ea62"
          className="absolute top-[25px] right-0"
        />
      ) : (
        ''
      )}

      {validationFieldMsg(formState.errors[RegisterName]?.message, theme)}
    </div>
  );
};
