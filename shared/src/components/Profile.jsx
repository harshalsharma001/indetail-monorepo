"use client";
import { useForm } from "react-hook-form";
import { FiEdit } from "react-icons/fi";
import { useCallback, useContext, useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { BiHide } from "react-icons/bi";
import { BiShow } from "react-icons/bi";
import { TextInput } from "../commonComponents/CommonInput";
import CommonLayout from "../layout/CommonLayout";
import { STATUS_CODES } from "../utils/statusCode";
import { STATUS_MSG } from "../utils/statusMsg";
import { UserContext } from "../Context/UserContext";
import { updateUserDetail } from "../redux/slices/userSlice";
import { fetchMemberProfile ,updateMemberProfile} from "../services/APIClient";

export default function ProfilePage() {
  const { register, handleSubmit, formState, reset, setValue } = useForm({
    defaultValues: {
      firstName: "",
      surname: "",
      emailaddress: "",
      password: "",
    },
  });

  // const [profilePreview, setProfilePreview] = useState("");

  // const handleImageChange = (e) => {
  //   const file = e.target.files?.[0];
  //   if (file) {
  //     const previewURL = URL.createObjectURL(file);
  //     setProfilePreview(previewURL);
  //   }
  // };
  const [profileImage, setProfileImage] = useState(null);
  const [profileImageFile, setProfileImageFile] = useState(null);
  const [passwordType, setPasswordType] = useState("password");
  // const [existingProfileIconUrl, setExistingProfileIconUrl] = useState(null);
  const handleImageUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const validTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    const maxSize = 5 * 1024 * 1024;

    if (!validTypes.includes(file.type)) {
      toast.error("Only JPG, PNG, GIF, or WEBP images are allowed.");
      return;
    }

    if (file.size > maxSize) {
      toast.error("Image size must be under 5MB.");
      return;
    }

    setProfileImageFile(file);

    const reader = new FileReader();
    reader.onload = (e) => {
      setProfileImage(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = (data) => {
    // Handle form submission here
  };
  const { setIsLoading } = useContext(UserContext);
  const handleCancel = () => {
    reset();
    router.push("/team-dashboard");
    // setProfilePreview("");
  };
  const dispatch = useDispatch();
  const router = useRouter();
  const fetchTeamMemberDetails = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetchMemberProfile();

      if (response?.data?.code === STATUS_CODES.SUCCESS) {
        const memberData = response?.data?.data;

        setValue("firstName", memberData.firstName || "");
        setValue("surname", memberData.surname || "");
        setValue("emailaddress", memberData.email || "");
        setValue("password", memberData.password || "");
        setProfileImage(memberData.profileIcon);
        // setExistingProfileIconUrl(memberData.profileIcon);

        dispatch(
          updateUserDetail({
            firstName: memberData.firstName,
            surname: memberData.surname,
            profileIcon: memberData.profileIcon,
          })
        );
      } else {
        response?.data?.code && toast.error(STATUS_MSG[response?.data?.code]);
      }
    } catch (error) {
      console.error("Error fetching team member", error);
    } finally {
      setIsLoading(false);
    }
  }, []);
  const updateTeamMemberDetails = useCallback(
    async (values) => {
      try {
        setIsLoading(true);
        const formData = new FormData();
        formData.append("firstName", values.firstName);
        formData.append("surname", values.surname);
        formData.append("email", values.emailaddress);
        formData.append("password", values.password);
        if (profileImageFile) {
          formData.append("profileIcon", profileImageFile);
        }

        const response = await updateMemberProfile(formData);

        if (response?.code === STATUS_CODES.SUCCESS) {
          fetchTeamMemberDetails();
          // dispatch(
          //   updateUserDetail({
          //     firstName: values.firstName,
          //     surname: values.surname,
          //     profileIcon: profileImageFile
          //       ? URL.createObjectURL(profileImageFile)
          //       : existingProfileIconUrl,
          //   })
          // );
          toast.success("Profile updated successfully!");
          router.push("/team-dashboard");
        } else {
          response?.code && toast.error(STATUS_MSG[response.code]);
        }
      } catch (error) {
        console.error("Error updating team member:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [profileImageFile]
  );
  useEffect(() => {
    fetchTeamMemberDetails();
  }, [fetchTeamMemberDetails]);

  return (
    <CommonLayout>
      <div className="min-h-screen bg-[#FFFFFF] p-0">
        <div className="px-[42px] bg-white">
          <div className="pt-[15px] mb-[20px]">
            <h1
              className="text-[28px] font-normal text-black mb-[19px]"
              style={{
                fontFamily:
                  "HelveticaNeue, -apple-system, Roboto, Helvetica, sans-serif",
              }}
            >
              Edit Profile
            </h1>
            <div
              className="text-[12px] font-medium text-black"
              style={{
                fontFamily:
                  "Figtree,  -apple-system, Roboto, Helvetica, sans-serif",
              }}
            >
              MANAGE PROFILE
            </div>
          </div>

          {/* Profile Form Container */}
          <div className="w-[904px] min-h-[480px] bg-[#F5F5F5] rounded-[6px] px-[19px] py-[19px] mb-10">
            <div className="mb-[25px]">
              <h2
                className="text-[14px] font-bold text-[#217093]"
                style={{
                  fontFamily:
                    "Figtree, -apple-system, Roboto, Helvetica, sans-serif",
                }}
              >
                YOUR PROFILE
              </h2>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
              {/* First Name */}
              <div className="mb-[10px] max-w-[600px]">
                <TextInput
                  label="First Name"
                  RegisterName="firstName"
                  register={register}
                  formState={formState}
                  placeholder="Input First Name"
                  type="text"
                  theme="light"
                />
              </div>

              {/* Surname */}
              <div className="mb-[15px] max-w-[600px]">
                <TextInput
                  label="Surname"
                  RegisterName="surname"
                  register={register}
                  formState={formState}
                  placeholder="Input Surname"
                  type="text"
                  theme="light"
                />
              </div>
              <h2
                className="text-[14px] mb-[10px] font-bold text-[#217093]"
                style={{
                  fontFamily:
                    "Figtree, -apple-system, Roboto, Helvetica, sans-serif",
                }}
              >
                EMAIL AND PASSWORD
              </h2>
              {/* Email */}
              <div className="mb-[10px] max-w-[600px]">
                <TextInput
                  label="Email"
                  RegisterName="emailaddress"
                  register={register}
                  formState={formState}
                  placeholder="Input Email"
                  type="text"
                  theme="light"
                />
              </div>

              <div className="mb-[30px] w-full max-w-[600px] relative">
                <TextInput
                  label="Password"
                  RegisterName="password"
                  register={register}
                  formState={formState}
                  placeholder="Input Password"
                  type={passwordType}
                  theme="light"
                  className=""
                />
                <div
                  onClick={() =>
                    setPasswordType((pre) =>
                      pre == "text" ? "password" : "text"
                    )
                  }
                >
                  {passwordType == "password" ? (
                    <BiHide
                      size={20}
                      className="text-gray-500 cursor-pointer absolute top-[34px] right-2"
                    />
                  ) : (
                    <BiShow
                      size={20}
                      className="text-gray-500 cursor-pointer absolute top-[34px] right-2"
                    />
                  )}
                </div>
              </div>
              {/* Profile Icon */}
              <div className="mb-[50px]">
                <label
                  className="block text-[13px] font-medium text-black mb-[7px]"
                  style={{
                    fontFamily:
                      "Figtree, -apple-system, Roboto, Helvetica, sans-serif",
                  }}
                >
                  Profile Icon
                </label>

                <div className="relative w-[80px] h-[80px]">
                  {/* Hidden file input */}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    id="profileImageUpload"
                    onChange={handleImageUpload}
                  />

                  {/* Profile Circle */}
                  <label
                    htmlFor="profileImageUpload"
                    className="w-full h-full rounded-full bg-black flex items-center justify-center cursor-pointer overflow-hidden relative"
                  >
                    {/* Profile Image Preview */}
                    {profileImage ? (
                      <Image
                        src={profileImage}
                        alt="Profile"
                        fill
                        sizes="(max-width: 80px) 100vw, 80px"
                        className="object-cover rounded-full"
                      />
                    ) : null}

                    {/* Edit Icon (Always visible) */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                      <FiEdit className="text-white w-5 h-5" />
                    </div>
                  </label>
                </div>
              </div>

              {/* Buttons moved inside gray box */}
              <div className="flex justify-between pt-[10px] max-w-[600px]">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="w-[109px] h-[39px] bg-[#E7E7E7] rounded-[4px] text-[14px] font-bold text-black hover:bg-gray-300 transition-colors flex items-center justify-center"
                  style={{
                    fontFamily:
                      "Figtree, -apple-system, Roboto, Helvetica, sans-serif",
                  }}
                >
                  CANCEL
                </button>

                <button
                  onClick={handleSubmit(updateTeamMemberDetails)}
                  type="submit"
                  className="w-[148px] h-[39px] bg-[#217093] rounded-[4px] text-[14px] font-bold text-white hover:bg-[#1a5a78] transition-colors flex items-center justify-center"
                  style={{
                    fontFamily:
                      "Figtree, -apple-system, Roboto, Helvetica, sans-serif",
                  }}
                >
                  SAVE PROFILE
                </button>
              </div>
            </form>
          </div>
        </div>
        {/* <div className="h-5 bg-[#ffffff]" /> */}
      </div>
    </CommonLayout>
  );
}
