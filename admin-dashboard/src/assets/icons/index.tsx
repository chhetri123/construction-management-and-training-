interface IconProps {
  className?: string;
  fill?: string;
  stroke?: string;
}

export const CalendarIcon = ({
  className,
  fill = "none",
  stroke = "#292929",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      className={className}
      viewBox="0 0 20 20"
      fill={fill}
    >
      <path
        d="M6.66602 1.66699V4.16699"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.334 1.66699V4.16699"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.91602 7.5752H17.0827"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 7.08366V14.167C17.5 16.667 16.25 18.3337 13.3333 18.3337H6.66667C3.75 18.3337 2.5 16.667 2.5 14.167V7.08366C2.5 4.58366 3.75 2.91699 6.66667 2.91699H13.3333C16.25 2.91699 17.5 4.58366 17.5 7.08366Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.99607 11.4167H10.0036"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.91209 11.4167H6.91957"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.91209 13.9167H6.91957"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const LessonIcon = ({
  className,
  fill = "none",
  stroke = "#1A446C",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="21"
      className={className}
      viewBox="0 0 20 21"
      fill={fill}
    >
      <path
        d="M18.3327 14.4501V4.39174C18.3327 3.39174 17.516 2.65008 16.5243 2.73341H16.4744C14.7244 2.88341 12.066 3.77508 10.5827 4.70841L10.441 4.80008C10.1993 4.95008 9.79935 4.95008 9.55768 4.80008L9.34935 4.67508C7.86602 3.75008 5.21602 2.86674 3.46602 2.72508C2.47435 2.64174 1.66602 3.39174 1.66602 4.38341V14.4501C1.66602 15.2501 2.31602 16.0001 3.11602 16.1001L3.35768 16.1334C5.16602 16.3751 7.95768 17.2917 9.55768 18.1667L9.59102 18.1834C9.81602 18.3084 10.1743 18.3084 10.391 18.1834C11.991 17.3001 14.791 16.3751 16.6077 16.1334L16.8827 16.1001C17.6827 16.0001 18.3327 15.2501 18.3327 14.4501Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 5.0752V17.5752"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.45898 7.5752H4.58398"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.08398 10.0752H4.58398"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const ClockIcon = ({
  className,
  fill = "none",
  stroke = "#1A446C",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="21"
      className={className}
      viewBox="0 0 20 21"
      fill={fill}
    >
      <path
        d="M10 7.16699V11.3337"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.0007 18.8333C5.97565 18.8333 2.70898 15.5667 2.70898 11.5417C2.70898 7.51667 5.97565 4.25 10.0007 4.25C14.0257 4.25 17.2923 7.51667 17.2923 11.5417"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 2.16699H12.5"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.416 15.9165V14.9498C12.416 13.7581 13.266 13.2665 14.2993 13.8665L15.1327 14.3498L15.966 14.8331C16.9994 15.4331 16.9994 16.4081 15.966 17.0081L15.1327 17.4915L14.2993 17.9748C13.266 18.5748 12.416 18.0831 12.416 16.8915V15.9165Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export const ModeIcon = ({
  className,
  fill = "none",
  stroke = "#292929",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      className={className}
      fill={fill}
    >
      <path
        d="M9.99922 7.76699C10.9909 7.76699 11.7992 6.95866 11.7992 5.96699C11.7992 4.97533 10.9909 4.16699 9.99922 4.16699C9.00755 4.16699 8.19922 4.97533 8.19922 5.96699C8.19922 6.95866 9.00755 7.76699 9.99922 7.76699Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.65742 15.8334C6.64909 15.8334 7.45742 15.0251 7.45742 14.0334C7.45742 13.0417 6.64909 12.2334 5.65742 12.2334C4.66576 12.2334 3.85742 13.0417 3.85742 14.0334C3.85742 15.0251 4.65742 15.8334 5.65742 15.8334Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.341 15.8334C15.3327 15.8334 16.141 15.0251 16.141 14.0334C16.141 13.0417 15.3327 12.2334 14.341 12.2334C13.3493 12.2334 12.541 13.0417 12.541 14.0334C12.541 15.0251 13.3493 15.8334 14.341 15.8334Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const CertificateIcon = ({
  className,
  fill = "none",
  stroke = "#171717",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill={fill}
      className={className}
    >
      <path
        d="M18.0495 8.70041L17.2328 12.1837C16.5328 15.1921 15.1495 16.4087 12.5495 16.1587C12.1328 16.1254 11.6828 16.0504 11.1995 15.9337L9.7995 15.6004C6.3245 14.7754 5.2495 13.0587 6.06617 9.57541L6.88283 6.08375C7.0495 5.37541 7.2495 4.75875 7.4995 4.25041C8.4745 2.23375 10.1328 1.69208 12.9162 2.35041L14.3078 2.67541C17.7995 3.49208 18.8662 5.21708 18.0495 8.70041Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5493 16.1583C12.0326 16.5083 11.3826 16.8 10.591 17.0583L9.27431 17.4917C5.96597 18.5583 4.22431 17.6667 3.14931 14.3583L2.08264 11.0667C1.01597 7.75833 1.89931 6.00833 5.20764 4.94167L6.52431 4.50833C6.86597 4.4 7.19097 4.30833 7.49931 4.25C7.24931 4.75833 7.04931 5.375 6.88264 6.08333L6.06597 9.575C5.24931 13.0583 6.32431 14.775 9.79931 15.6L11.1993 15.9333C11.6826 16.05 12.1326 16.125 12.5493 16.1583Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5332 7.1084L14.5749 8.1334"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.7168 10.333L12.1335 10.9497"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const WarningIcon = ({
  className,
  fill = "none",
  stroke = "#ffffff",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="21"
      viewBox="0 0 20 21"
      fill={fill}
      className={className}
    >
      <path
        d="M10 6.9585V11.3335"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5675 7.64987V13.3498C17.5675 14.2832 17.0675 15.1499 16.2591 15.6249L11.3091 18.4832C10.5008 18.9499 9.50079 18.9499 8.68412 18.4832L3.73412 15.6249C2.92579 15.1582 2.42578 14.2915 2.42578 13.3498V7.64987C2.42578 6.71653 2.92579 5.84983 3.73412 5.37483L8.68412 2.5165C9.49246 2.04984 10.4925 2.04984 11.3091 2.5165L16.2591 5.37483C17.0675 5.84983 17.5675 6.7082 17.5675 7.64987Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 14V14.0833"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const CloudUploadIcon = ({
  className,
  fill = "none",
  stroke = "#292929",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M21.6799 16.9601L18.5499 9.65013C17.4899 7.17013 15.5399 7.07013 14.2299 9.43013L12.3399 12.8401C11.3799 14.5701 9.58993 14.7201 8.34993 13.1701L8.12993 12.8901C6.83993 11.2701 5.01993 11.4701 4.08993 13.3201L2.36993 16.7701C1.15993 19.1701 2.90993 22.0001 5.58993 22.0001H18.3499C20.9499 22.0001 22.6999 19.3501 21.6799 16.9601Z"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.97021 8C8.62707 8 9.97021 6.65685 9.97021 5C9.97021 3.34315 8.62707 2 6.97021 2C5.31336 2 3.97021 3.34315 3.97021 5C3.97021 6.65685 5.31336 8 6.97021 8Z"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const PeopleIcon = ({
  className,
  fill = "none",
  stroke = "#292929",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={fill}
      className={className}
    >
      <path
        d="M18.0001 7.16C17.9401 7.15 17.8701 7.15 17.8101 7.16C16.4301 7.11 15.3301 5.98 15.3301 4.58C15.3301 3.15 16.4801 2 17.9101 2C19.3401 2 20.4901 3.16 20.4901 4.58C20.4801 5.98 19.3801 7.11 18.0001 7.16Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.9699 14.4402C18.3399 14.6702 19.8499 14.4302 20.9099 13.7202C22.3199 12.7802 22.3199 11.2402 20.9099 10.3002C19.8399 9.59016 18.3099 9.35016 16.9399 9.59016"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.96998 7.16C6.02998 7.15 6.09998 7.15 6.15998 7.16C7.53998 7.11 8.63998 5.98 8.63998 4.58C8.63998 3.15 7.48998 2 6.05998 2C4.62998 2 3.47998 3.16 3.47998 4.58C3.48998 5.98 4.58998 7.11 5.96998 7.16Z"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.99994 14.4402C5.62994 14.6702 4.11994 14.4302 3.05994 13.7202C1.64994 12.7802 1.64994 11.2402 3.05994 10.3002C4.12994 9.59016 5.65994 9.35016 7.02994 9.59016"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.0001 14.6302C11.9401 14.6202 11.8701 14.6202 11.8101 14.6302C10.4301 14.5802 9.33008 13.4502 9.33008 12.0502C9.33008 10.6202 10.4801 9.47021 11.9101 9.47021C13.3401 9.47021 14.4901 10.6302 14.4901 12.0502C14.4801 13.4502 13.3801 14.5902 12.0001 14.6302Z"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.09021 17.7804C7.68021 18.7204 7.68021 20.2603 9.09021 21.2003C10.6902 22.2703 13.3102 22.2703 14.9102 21.2003C16.3202 20.2603 16.3202 18.7204 14.9102 17.7804C13.3202 16.7204 10.6902 16.7204 9.09021 17.7804Z"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export const Profile2Icon = ({
  className,
  fill = "none",
  stroke = "#292929",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={fill}
      className={className}
    >
      <path
        d="M9.16006 10.87C9.06006 10.86 8.94006 10.86 8.83006 10.87C6.45006 10.79 4.56006 8.84 4.56006 6.44C4.56006 3.99 6.54006 2 9.00006 2C11.4501 2 13.4401 3.99 13.4401 6.44C13.4301 8.84 11.5401 10.79 9.16006 10.87Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.4098 4C18.3498 4 19.9098 5.57 19.9098 7.5C19.9098 9.39 18.4098 10.93 16.5398 11C16.4598 10.99 16.3698 10.99 16.2798 11"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.16021 14.56C1.74021 16.18 1.74021 18.82 4.16021 20.43C6.91021 22.27 11.4202 22.27 14.1702 20.43C16.5902 18.81 16.5902 16.17 14.1702 14.56C11.4302 12.73 6.92021 12.73 4.16021 14.56Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.3398 20C19.0598 19.85 19.7398 19.56 20.2998 19.13C21.8598 17.96 21.8598 16.03 20.2998 14.86C19.7498 14.44 19.0798 14.16 18.3698 14"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const MoneyIcon = ({
  className,
  fill = "none",
  stroke = "#292929",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={fill}
      className={className}
    >
      <path
        d="M18.0001 7.16C17.9401 7.15 17.8701 7.15 17.8101 7.16C16.4301 7.11 15.3301 5.98 15.3301 4.58C15.3301 3.15 16.4801 2 17.9101 2C19.3401 2 20.4901 3.16 20.4901 4.58C20.4801 5.98 19.3801 7.11 18.0001 7.16Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.9699 14.4402C18.3399 14.6702 19.8499 14.4302 20.9099 13.7202C22.3199 12.7802 22.3199 11.2402 20.9099 10.3002C19.8399 9.59016 18.3099 9.35016 16.9399 9.59016"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.96998 7.16C6.02998 7.15 6.09998 7.15 6.15998 7.16C7.53998 7.11 8.63998 5.98 8.63998 4.58C8.63998 3.15 7.48998 2 6.05998 2C4.62998 2 3.47998 3.16 3.47998 4.58C3.48998 5.98 4.58998 7.11 5.96998 7.16Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.99994 14.4402C5.62994 14.6702 4.11994 14.4302 3.05994 13.7202C1.64994 12.7802 1.64994 11.2402 3.05994 10.3002C4.12994 9.59016 5.65994 9.35016 7.02994 9.59016"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.0001 14.6302C11.9401 14.6202 11.8701 14.6202 11.8101 14.6302C10.4301 14.5802 9.33008 13.4502 9.33008 12.0502C9.33008 10.6202 10.4801 9.47021 11.9101 9.47021C13.3401 9.47021 14.4901 10.6302 14.4901 12.0502C14.4801 13.4502 13.3801 14.5902 12.0001 14.6302Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.09021 17.7804C7.68021 18.7204 7.68021 20.2603 9.09021 21.2003C10.6902 22.2703 13.3102 22.2703 14.9102 21.2003C16.3202 20.2603 16.3202 18.7204 14.9102 17.7804C13.3202 16.7204 10.6902 16.7204 9.09021 17.7804Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const ApproveIcon = ({ className, fill = "#fff" }: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="62"
      height="63"
      viewBox="0 0 62 63"
      fill={fill}
      className={className}
    >
      <g clipPath="url(#clip0_1252_25769)">
        <path
          d="M62 31.5C62 48.6208 48.1208 62.5 31 62.5C13.8792 62.5 0 48.6208 0 31.5C0 14.3792 13.8792 0.5 31 0.5C48.1208 0.5 62 14.3792 62 31.5Z"
          fill="#FFE26F"
        />
        <path
          d="M14.9043 39.4579L37.3045 61.8581C49.366 59.3659 58.865 49.867 61.3572 37.8056L38.9569 15.4053L14.9043 39.4579Z"
          fill="#FFD428"
        />
        <path
          d="M31.0001 15.7579C28.7015 15.7579 26.0459 13.8858 24.047 14.7147C21.9748 15.574 21.4303 18.807 19.8687 20.3687C18.3072 21.9302 15.074 22.4748 14.2147 24.547C13.3858 26.5459 15.2579 29.2015 15.2579 31.5001C15.2579 33.7987 13.3859 36.4543 14.2147 38.4532C15.074 40.5253 18.307 41.0699 19.8687 42.6315C21.4302 44.193 21.9748 47.4262 24.047 48.2855C26.0459 49.1144 28.7015 47.2423 31.0001 47.2423L38.8283 29.5313L31.0001 15.7579Z"
          fill="#00D08B"
        />
        <path
          d="M31 15.7579V47.2423C33.2986 47.2423 35.9542 49.1144 37.9531 48.2855C40.0252 47.4262 40.5698 44.193 42.1314 42.6315C43.6929 41.07 46.9261 40.5253 47.7854 38.4532C48.6143 36.4543 46.7422 33.7987 46.7422 31.5001C46.7422 29.2015 48.6143 26.5459 47.7854 24.547C46.9261 22.4748 43.693 21.9303 42.1314 20.3687C40.5699 18.8072 40.0252 15.574 37.9531 14.7147C35.9542 13.8858 33.2986 15.7579 31 15.7579Z"
          fill="#00B479"
        />
        <path
          d="M38.8283 31.5L31 43.712C24.2556 43.712 18.7881 38.2445 18.7881 31.5C18.7881 24.7556 24.2556 19.2881 31 19.2881L38.8283 31.5Z"
          fill="#00EC9D"
        />
        <path
          d="M43.2119 31.5C43.2119 38.2445 37.7444 43.712 31 43.712V19.2881C37.7444 19.2881 43.2119 24.7556 43.2119 31.5Z"
          fill="#00D08B"
        />
        <path
          d="M30.9998 31.7962L29.3325 33.9007L25.3283 29.5312L22.7305 31.9118L29.5272 39.3289L30.9998 37.4702L32.5251 33.3748L30.9998 31.7962Z"
          fill="white"
        />
        <path
          d="M31 37.4703L39.4923 26.7516L36.7305 24.5635L31 31.7963V37.4703Z"
          fill="#E9E9EC"
        />
      </g>
      <defs>
        <clipPath id="clip0_1252_25769">
          <rect
            width="62"
            height="62"
            fill={fill}
            transform="translate(0 0.5)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export const UserIcon = ({
  className,
  fill = "none",
  stroke = "#818181",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill={fill}
      className={className}
    >
      <path
        d="M9.99998 9.99935C12.3012 9.99935 14.1666 8.13387 14.1666 5.83268C14.1666 3.5315 12.3012 1.66602 9.99998 1.66602C7.69879 1.66602 5.83331 3.5315 5.83331 5.83268C5.83331 8.13387 7.69879 9.99935 9.99998 9.99935Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.1583 18.3333C17.1583 15.1083 13.95 12.5 10 12.5C6.05001 12.5 2.84167 15.1083 2.84167 18.3333"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const CourseIcon = ({
  className,
  fill = "none",
  stroke = "#818181",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill={fill}
      className={className}
    >
      <path
        d="M7.50002 18.3327H12.5C16.6667 18.3327 18.3334 16.666 18.3334 12.4993V7.49935C18.3334 3.33268 16.6667 1.66602 12.5 1.66602H7.50002C3.33335 1.66602 1.66669 3.33268 1.66669 7.49935V12.4993C1.66669 16.666 3.33335 18.3327 7.50002 18.3327Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.3167 12.7247V6.31637C15.3167 5.6747 14.8 5.20805 14.1667 5.25805H14.1334C13.0167 5.34971 11.325 5.92472 10.375 6.51639L10.2834 6.57473C10.1334 6.66639 9.875 6.66639 9.71666 6.57473L9.58335 6.49139C8.64169 5.89972 6.95002 5.34137 5.83335 5.24971C5.20002 5.19971 4.68335 5.67472 4.68335 6.30806V12.7247C4.68335 13.233 5.1 13.7164 5.60834 13.7747L5.75833 13.7997C6.90833 13.9497 8.69171 14.5414 9.70837 15.0997L9.73335 15.1081C9.87501 15.1914 10.1083 15.1914 10.2417 15.1081C11.2583 14.5414 13.05 13.958 14.2083 13.7997L14.3834 13.7747C14.9 13.7164 15.3167 13.2414 15.3167 12.7247Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 6.75V14.7167"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const TutorIcon = ({
  className,
  fill = "none",
  stroke = "#818181",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill={fill}
      className={className}
    >
      <path
        d="M15.1167 18.0176C14.3834 18.2343 13.5167 18.3343 12.5 18.3343H7.50003C6.48336 18.3343 5.6167 18.2343 4.88336 18.0176C5.0667 15.8509 7.29169 14.1426 10 14.1426C12.7084 14.1426 14.9334 15.8509 15.1167 18.0176Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 1.66602H7.50002C3.33335 1.66602 1.66669 3.33268 1.66669 7.49935V12.4993C1.66669 15.6493 2.61669 17.3743 4.88335 18.016C5.06669 15.8493 7.29169 14.141 10 14.141C12.7084 14.141 14.9334 15.8493 15.1167 18.016C17.3834 17.3743 18.3334 15.6493 18.3334 12.4993V7.49935C18.3334 3.33268 16.6667 1.66602 12.5 1.66602ZM10 11.8077C8.35002 11.8077 7.01669 10.466 7.01669 8.81603C7.01669 7.16603 8.35002 5.83268 10 5.83268C11.65 5.83268 12.9834 7.16603 12.9834 8.81603C12.9834 10.466 11.65 11.8077 10 11.8077Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.9833 8.81733C12.9833 10.4673 11.65 11.809 10 11.809C8.35 11.809 7.01666 10.4673 7.01666 8.81733C7.01666 7.16733 8.35 5.83398 10 5.83398C11.65 5.83398 12.9833 7.16733 12.9833 8.81733Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const WorkIcon = ({
  className,
  fill = "none",
  stroke = "#818181",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={fill}
      className={className}
    >
      <path
        d="M21.08 8.58003V15.42C21.08 16.54 20.48 17.58 19.51 18.15L13.57 21.58C12.6 22.14 11.4 22.14 10.42 21.58L4.48 18.15C3.51 17.59 2.91 16.55 2.91 15.42V8.58003C2.91 7.46003 3.51 6.41999 4.48 5.84999L10.42 2.42C11.39 1.86 12.59 1.86 13.57 2.42L19.51 5.84999C20.48 6.41999 21.08 7.45003 21.08 8.58003Z"
        stroke="#818181"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 10.9998C13.2868 10.9998 14.33 9.95662 14.33 8.6698C14.33 7.38298 13.2868 6.33984 12 6.33984C10.7132 6.33984 9.67 7.38298 9.67 8.6698C9.67 9.95662 10.7132 10.9998 12 10.9998Z"
        stroke="#818181"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 16.6603C16 14.8603 14.21 13.4004 12 13.4004C9.79 13.4004 8 14.8603 8 16.6603"
        stroke="#818181"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const WorkProfile2Icon = ({
  className,
  fill = "none",
  stroke = "#818181",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={fill}
      className={className}
    >
      <path
        d="M9.16 10.87C9.06 10.86 8.94 10.86 8.83 10.87C6.45 10.79 4.56 8.84 4.56 6.44C4.56 3.99 6.54 2 9 2C11.45 2 13.44 3.99 13.44 6.44C13.43 8.84 11.54 10.79 9.16 10.87Z"
        stroke="#818181"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.41 4C18.35 4 19.91 5.57 19.91 7.5C19.91 9.39 18.41 10.93 16.54 11C16.46 10.99 16.37 10.99 16.28 11"
        stroke="#818181"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.16 14.56C1.74 16.18 1.74 18.82 4.16 20.43C6.91 22.27 11.42 22.27 14.17 20.43C16.59 18.81 16.59 16.17 14.17 14.56C11.43 12.73 6.92 12.73 4.16 14.56Z"
        stroke="#818181"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.34 20C19.06 19.85 19.74 19.56 20.3 19.13C21.86 17.96 21.86 16.03 20.3 14.86C19.75 14.44 19.08 14.16 18.37 14"
        stroke="#818181"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const People3Icon = ({
  className,
  fill = "none",
  stroke = "#818181",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={fill}
      className={className}
    >
      <path
        d="M18 7.16C17.94 7.15 17.87 7.15 17.81 7.16C16.43 7.11 15.33 5.98 15.33 4.58C15.33 3.15 16.48 2 17.91 2C19.34 2 20.49 3.16 20.49 4.58C20.48 5.98 19.38 7.11 18 7.16Z"
        stroke="#818181"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.97 14.4402C18.34 14.6702 19.85 14.4302 20.91 13.7202C22.32 12.7802 22.32 11.2402 20.91 10.3002C19.84 9.59016 18.31 9.35016 16.94 9.59016"
        stroke="#818181"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.97 7.16C6.03 7.15 6.1 7.15 6.16 7.16C7.54 7.11 8.64 5.98 8.64 4.58C8.64 3.15 7.49 2 6.06 2C4.63 2 3.48 3.16 3.48 4.58C3.49 5.98 4.59 7.11 5.97 7.16Z"
        stroke="#818181"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 14.4402C5.63 14.6702 4.12 14.4302 3.06 13.7202C1.65 12.7802 1.65 11.2402 3.06 10.3002C4.13 9.59016 5.66 9.35016 7.03 9.59016"
        stroke="#818181"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 14.6307C11.94 14.6207 11.87 14.6207 11.81 14.6307C10.43 14.5807 9.33 13.4507 9.33 12.0507C9.33 10.6207 10.48 9.4707 11.91 9.4707C13.34 9.4707 14.49 10.6307 14.49 12.0507C14.48 13.4507 13.38 14.5907 12 14.6307Z"
        stroke="#818181"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.09 17.7813C7.68 18.7213 7.68 20.2613 9.09 21.2013C10.69 22.2713 13.31 22.2713 14.91 21.2013C16.32 20.2613 16.32 18.7213 14.91 17.7813C13.32 16.7213 10.69 16.7213 9.09 17.7813Z"
        stroke="#818181"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const DocumentIcon = ({
  className,
  fill = "none",
  stroke = "#818181",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={fill}
      className={className}
    >
      <path
        d="M21 7V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V7C3 4 4.5 2 8 2H16C19.5 2 21 4 21 7Z"
        stroke="#818181"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 4.5V6.5C14.5 7.6 15.4 8.5 16.5 8.5H18.5"
        stroke="#818181"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 13H12"
        stroke="#818181"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 17H16"
        stroke="#818181"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const FileIcon = ({
  className,
  fill = "none",
  stroke = "#818181",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={fill}
      className={className}
    >
      <path
        d="M8 2V5"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 2V5"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 11H15"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 15H12"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 22H9C4 22 3 19.94 3 15.82V9.65C3 4.95 4.67 3.69 8 3.5H16C19.33 3.68 21 4.95 21 9.65V16"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 16L15 22V19C15 17 16 16 18 16H21Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const UserSearchIcon = ({
  className,
  fill = "none",
  stroke = "#818181",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={fill}
      className={className}
    >
      <path
        d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.40997 22C3.40997 18.13 7.26 15 12 15"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.2 21.4C19.9673 21.4 21.4 19.9673 21.4 18.2C21.4 16.4327 19.9673 15 18.2 15C16.4327 15 15 16.4327 15 18.2C15 19.9673 16.4327 21.4 18.2 21.4Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 22L21 21"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const RolesIcon = ({
  className,
  fill = "none",
  stroke = "#818181",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={fill}
      className={className}
    >
      <path
        d="M11.46 13.7294C13.0119 13.7294 14.27 12.4713 14.27 10.9194C14.27 9.36745 13.0119 8.10938 11.46 8.10938C9.90809 8.10938 8.65001 9.36745 8.65001 10.9194C8.65001 12.4713 9.90809 13.7294 11.46 13.7294Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.65 20.1988C16.65 17.8688 14.33 15.9688 11.46 15.9688C8.59 15.9688 6.27 17.8588 6.27 20.1988"
        stroke="#818181"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 12.5C21 17.75 16.75 22 11.5 22C6.25 22 2 17.75 2 12.5C2 7.25 6.25 3 11.5 3C12.81 3 14.06 3.25999 15.2 3.73999C15.07 4.13999 15 4.56 15 5C15 5.75 15.21 6.46 15.58 7.06C15.78 7.4 16.04 7.70997 16.34 7.96997C17.04 8.60997 17.97 9 19 9C19.44 9 19.86 8.92998 20.25 8.78998C20.73 9.92998 21 11.19 21 12.5Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23 5C23 5.32 22.96 5.62999 22.88 5.92999C22.79 6.32999 22.63 6.72 22.42 7.06C21.94 7.87 21.17 8.49998 20.25 8.78998C19.86 8.92998 19.44 9 19 9C17.97 9 17.04 8.60997 16.34 7.96997C16.04 7.70997 15.78 7.4 15.58 7.06C15.21 6.46 15 5.75 15 5C15 4.56 15.07 4.13999 15.2 3.73999C15.39 3.15999 15.71 2.64002 16.13 2.21002C16.86 1.46002 17.88 1 19 1C20.18 1 21.25 1.51002 21.97 2.33002C22.61 3.04002 23 3.98 23 5Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.49 4.98047H17.51"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 3.51953V6.50952"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const HeplIcon = ({
  className,
  fill = "none",
  stroke = "#818181",
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={fill}
      className={className}
    >
      <path
        d="M17 18.4297H13L8.54999 21.3897C7.88999 21.8297 7 21.3598 7 20.5598V18.4297C4 18.4297 2 16.4297 2 13.4297V7.42969C2 4.42969 4 2.42969 7 2.42969H17C20 2.42969 22 4.42969 22 7.42969V13.4297C22 16.4297 20 18.4297 17 18.4297Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 11.3594V11.1494C12 10.4694 12.42 10.1094 12.84 9.8194C13.25 9.5394 13.66 9.17941 13.66 8.51941C13.66 7.59941 12.92 6.85938 12 6.85938C11.08 6.85938 10.34 7.59941 10.34 8.51941"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.9955 13.75H12.0045"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
