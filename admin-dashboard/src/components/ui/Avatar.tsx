import { Box } from "@mui/material";
import Image from "next/image";

export const Avatar = ({
  imageUrl,
  name,
}: {
  imageUrl: string;
  name: string;
}) => {
  if (imageUrl && imageUrl !== "") {
    return (
      <Box
        sx={{
          width: "130px",
          height: "130px",
        }}
      >
        <Image
          src={imageUrl}
          alt="student avatar"
          width={100}
          height={100}
          className="w-[130px] h-[130px] object-cover rounded-4xl inset-0"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      </Box>
    );
  }

  return (
    <div className="w-[130px] h-[130px] bg-gradient-to-br from-blue-500 to-purple-600 rounded-4xl flex items-center justify-center">
      <span className="text-3xl font-bold text-white">
        {name.split(" ")[0].charAt(0).toUpperCase() +
          name.split(" ")[1].charAt(0).toUpperCase() || "?"}
      </span>
    </div>
  );
};
