import Image from 'next/image';
import { CommonButton, ContextualPopup, images } from '@in-detail/shared';

export default function HourlyRateTab({ rates, formProps, onDelete }) {
  const { register, errors, handleSubmit, onSubmit } = formProps;
  return (
    <div>
      {rates?.map((rate, idx) => (
        <div
          key={idx}
          className="bg-nuteralGrey w-full rounded-md p-3 my-1.5 flex justify-between"
        >
          <div className="text-black text-[14px] font-Figtree font-semibold">
            {rate?.value}
          </div>
          <ContextualPopup
            triggerIcon={
              <Image
                src={images.iconMenuBlack}
                alt="menu icon black"
                width={24}
                height={24}
                className="ml-2"
              />
            }
            options={[
              {
                label: 'Delete',
                icon: (
                  <Image
                    src={images.iconDelete}
                    alt="delete icon"
                    width={14}
                    height={14}
                  />
                ),
                onClick: () => onDelete(rate._id, 'rate'),
              },
            ]}
          />
        </div>
      ))}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="bg-nuteralGrey w-full rounded-md my-1.5 p-2">
          <div className="max-w-[400px] w-full flex justify-between gap-4">
            <input
              type="text"
              inputMode="numeric"
              {...register('hourlyRate', {
                required: 'Please enter hourly rate',
              })}
              onBeforeInput={(e) => {
                const value = e.target.value + e.data;
                const regex = /^\d{0,4}(\.\d{0,2})?$/;

                if (e.data && !regex.test(value)) {
                  e.preventDefault();
                }
              }}
              placeholder="Input Rate (number only)"
              className="text-[var(--color-black)] text-[12.5px] font-Figtree font-normal outline-none px-3 py-2 rounded w-full bg-white placeholder:font-normal placeholder:text-gray-600"
            />

            <CommonButton
              label="SAVE RATE"
              type="submit"
              bgColor="bg-blueShade"
              textColor="text-white"
              width="150px"
              px="16px"
              py="8px"
              fontSize="14px"
              className="font-Figtree font-semibold rounded"
            />
          </div>
          <div className="max-w-[400px] w-full">
            <span className="text-red-500 text-xs mt-1 min-h-[18px] block">
              {errors.hourlyRate?.message || '\u00A0'}
            </span>
          </div>
        </div>
      </form>
    </div>
  );
}
