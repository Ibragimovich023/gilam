const Star = ({ className, ...props }) => {
  return (
    <svg
      height="16"
      width="16"
      fill="currentColor"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_59_287)">
        <path
          d="M8.00002 12.174L3.29802 14.806L4.34802 9.52065L0.391357 5.86198L5.74269 5.22732L8.00002 0.333984L10.2574 5.22732L15.6087 5.86198L11.652 9.52065L12.702 14.806L8.00002 12.174Z"
          fill="currentColor"
          opacity="0.5"
        />
      </g>
      <defs>
        <clipPath id="clip0_59_287">
          <rect height="16" width="16" fill="currentColor" rx="8" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Star;
