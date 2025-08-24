"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/providers/AuthContext";
import { useState } from "react";
import { ConfirmationDialog } from "@/components/ui/ConfirmationDialog";
import { useParams } from "next/navigation";
import { useSchedule } from "@/hooks/useSchedule";
import { useCourses } from "@/hooks/useCourses";
import { useRouter } from "next/navigation";
import LoadingUI from "@/components/ui/Loading";

export default function CheckoutPage() {
  const { id } = useParams();
  const { useGetSchedule } = useSchedule();
  const { user, isLoading } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isKYCDialogOpen, setIsKYCDialogOpen] = useState(false);
  const { useGetEnoll } = useCourses();
  const router = useRouter();

  const enrollMutation = useGetEnoll();

  const [formData, setFormData] = useState({
    first_name: user?.first_name || "",
    last_name: user?.last_name || "",
    phone: user?.phone || "",
    email: user?.email || "",
    address: user?.address || "",
  });

  const { data: scheduleData, isLoading: isScheduleLoading } = useGetSchedule(
    id as string
  );

  if (isLoading || isScheduleLoading) return <LoadingUI />;

  const schedule = scheduleData?.data.schedules;

  const handlePayment = () => {
    if (!user?.kyc_verified) {
      setIsKYCDialogOpen(true);
      return;
    }
    setIsOpen(true);
  };

  const handleKYCRedirect = () => {
    setIsKYCDialogOpen(false);
    router.push("/training/user/profile");
  };

  const handlePaymentConfirm = async () => {
    try {
      await enrollMutation.mutateAsync(schedule?._id as string);
      setIsOpen(false);
      router.push(`/training/courses/${schedule?.course?.slug}`);
    } catch (error) {
      setIsOpen(false);
    }
  };

  return (
    <>
      <section className="w-full h-full py-10  pb-44">
        <div className="section-width flex flex-col md:flex-row gap-8 xl:px-24">
          <div className="flex w-full md:w-[50%] xl:w-[60%] h-fit  flex-col gap-4 border border-black-20 rounded-lg p-8">
            <h1 className="text-2xl font-bold">Billing Details</h1>
            <div className="flex flex-col gap-4 w-full">
              <div className="flex flex-col lg:flex-row gap-4 w-full">
                <div className="flex flex-col gap-2 w-full">
                  <label
                    className="text-sm font-medium text-black-80"
                    htmlFor="first_name"
                  >
                    Name
                  </label>
                  <Input
                    type="text"
                    placeholder="First Name"
                    id="first_name"
                    name="first_name"
                    value={formData.first_name}
                    onChange={(e) =>
                      setFormData({ ...formData, first_name: e.target.value })
                    }
                  />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <label
                    className="text-sm font-medium text-black-80"
                    htmlFor="last_name"
                  >
                    Email
                  </label>
                  <Input
                    type="text"
                    placeholder="Last Name"
                    id="last_name"
                    name="last_name"
                    value={formData.last_name}
                    onChange={(e) =>
                      setFormData({ ...formData, last_name: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label
                    className="text-sm font-medium text-black-80"
                    htmlFor="phone"
                  >
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    placeholder="Phone"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    className="text-sm font-medium text-black-80"
                    htmlFor="email"
                  >
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="Email Address"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex w-full md:w-[50%] flex-col gap-6">
            <div className="flex flex-col gap-4 border border-black-20 rounded-lg p-4">
              <h1 className="text-xl font-bold">Apply Coupon</h1>
              <div className="flex flex-col gap-4">
                <Input type="text" placeholder="Coupon Code" />
              </div>
            </div>
            <div className="flex flex-col gap-10 border border-black-20 rounded-lg p-4">
              <h1 className="text-xl font-bold">Your Course</h1>

              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <h2 className="text-lg font-medium">Product</h2>
                  <h2 className="text-lg font-medium">Subtotal</h2>
                </div>

                <div className="flex justify-between items-start py-4 border-y border-gray-200">
                  <h3 className="text-sm max-w-sm  flex-1 font-normal">
                    {schedule?.course.title}
                  </h3>
                  <p className="text-base font-normal">
                    $ {schedule?.course.price}
                  </p>
                </div>

                <div className="flex justify-between items-center pb-4 border-b border-gray-200 ">
                  <p className="text-lg font-normal">Discount</p>
                  <p className="text-lg font-normal">$ 0</p>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <p className="text-xl font-medium">Total</p>
                  <p className="text-xl font-medium">
                    $ {schedule?.course.price}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 border border-black-20 rounded-lg p-4">
              <h1 className="text-xl font-bold">Payment Method</h1>
              <div className="flex flex-col gap-4 border border-black-20 rounded-lg p-4 w-fit">
                <h2 className="text-red-500"> Payme Logo</h2>
              </div>
            </div>

            <Button
              variant="secondary"
              className="w-fit text-white py-4"
              onClick={() => {
                handlePayment();
              }}
            >
              Proceed to Payment
            </Button>
          </div>
        </div>
      </section>
      <ConfirmationDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        onConfirm={handlePaymentConfirm}
        title="Are you sure you want to proceed ?"
        description={`You are about to make a payment of ${schedule?.course.price} for <b>${schedule?.course.title}</b>.`}
      />

      <ConfirmationDialog
        isOpen={isKYCDialogOpen}
        onOpenChange={setIsKYCDialogOpen}
        onConfirm={handleKYCRedirect}
        title="KYC Verification Required"
        description="Your KYC verification is not completed. Please complete your KYC verification to proceed with the payment."
        confirmText="Proceed with KYC Verification"
        cancelText="Cancel"
      />
    </>
  );
}
