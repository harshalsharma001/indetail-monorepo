'use client';
import Image from 'next/image';
import { images } from '../utils/Images';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import {
  fetchSettings,
  handleAdminLogin,
  handleMemberLogin,
} from '../redux/slices/userSlice';
import { STATUS_CODES } from '../utils/statusCode';
import { useDispatch } from 'react-redux';
import Toster from '../utils/Toaster';
import { ValidationSchema } from '../utils/ValidationSchema';
import { PROJECT_TYPES } from '../utils/Constant';
import { useContext } from 'react';
import { UserContext } from '../Context/UserContext';
import CommonButton from '../commonComponents/CommonButton';

const Login = ({ projectType }) => {
  const { setIsLoading } = useContext(UserContext);

  const dispatch = useDispatch();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (formDataValues) => {
    setIsLoading(true);

    const formData = new FormData();
    formData.append('email', formDataValues.emailaddress);
    formData.append('password', formDataValues.password);
    try {
      let response;
      if (projectType === PROJECT_TYPES.ADMIN) {
        response = await dispatch(handleAdminLogin(formData)).unwrap();
      } else {
        response = await dispatch(handleMemberLogin(formData)).unwrap();
      }

      if (response?.code === STATUS_CODES.SUCCESS) {
        await dispatch(fetchSettings());
        Toster('Login successful', 'success');
        router.push(
          projectType === PROJECT_TYPES.ADMIN ? '/dashboard' : '/team-dashboard'
        );
      }
      setIsLoading(false);
    } catch (error) {
      console.error('Login failed', error);
    
    }
  };

  return (
    <>
      <main className="min-h-screen flex items-start justify-center bg-white px-4">
        <div className="w-full max-w-sm flex flex-col items-center mt-15 pt-[45px]">
          <Image
            src={images.logoIndetail}
            alt="logo Indetail"
            width={171}
            height={222}
            priority
          />

          <h2 className="font-bold mb-4 mt-10 self-start text-blueShade text-[16px]">
            {projectType === PROJECT_TYPES.ADMIN
              ? 'ADMIN LOGIN'
              : 'MEMBER LOGIN'}
          </h2>

   
          <form onSubmit={handleSubmit(onSubmit)} className="w-full">
            <input
              {...register('emailaddress', ValidationSchema.emailaddress)}
              id="email"
              type="text"
              placeholder="Email Address"
              className="w-full border border-[#F3F3F3] rounded-[4px] px-4 py-2 text-[12.5px] text-black bg-[#F3F3F3] focus:outline-none"
              onKeyDown={(e) => {
                if (e.key === ' ') e.preventDefault();
              }}
            />
            {errors.emailaddress && (
              <p className="text-softRed text-sm mt-1">
                {errors.emailaddress.message}
              </p>
            )}

            <input
              {...register('password', ValidationSchema.password)}
              id="password"
              type="password"
              placeholder="Password"
              className="w-full mt-3 border border-[#F3F3F3] rounded-[4px] px-4 py-2 text-[12.5px] text-black bg-[#F3F3F3] focus:outline-none"
              onKeyDown={(e) => {
                if (e.key === ' ') e.preventDefault();
              }}
            />
            {errors.password && (
              <p className="text-softRed text-sm mt-1">
                {errors.password.message}
              </p>
            )}

            <div className="flex justify-between items-center text-sm mt-3 font-medium">
              <span className="text-blueShade text-[14px] font-medium">
                Welcome Back!
              </span>

              <CommonButton
                label="Submit"
                type="submit"
                bgColor="bg-blueShade"
                textColor="text-white"
                fontSize="14px"
                px="20px"
                py="8px"
                className="cursor-pointer rounded font-semibold"
              />
            </div>
          </form>
        </div>
      </main>
    </>
  );
};

export default Login;
