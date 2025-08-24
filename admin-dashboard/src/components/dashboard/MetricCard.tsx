import { Box, Typography } from "@mui/material";

interface MetricCardProps {
  title: string;
  value: string | number;
  percentageIncrease: string;
  daysText: string;
  progressColor: string;
  progressPercentage: number;
}

const MetricCard = ({
  title,
  value,
  percentageIncrease,
  daysText,
  progressColor,
  progressPercentage,
}: MetricCardProps) => {
  return (
    <Box
      sx={{
        bgcolor: "#0A111A",
        p: 3,
        borderRadius: 0,
        height: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Typography
        variant="h5"
        sx={{ color: "text.main", mb: 1, fontWeight: 500 }}
      >
        {title}
      </Typography>
      <Typography variant="h4" sx={{ mb: 1, fontWeight: 600 }}>
        {value}
      </Typography>

      <Box
        sx={{
          position: "absolute",
          height: "5px",
          width: "85%",
          bgcolor: "#1B212D",
        }}
      >
        <Box
          sx={{
            height: "100%",
            position: "absolute",
            bottom: 0,
            left: 0,
            width: `${progressPercentage}%`,
            bgcolor: progressColor,
            transition: "width 0.5s ease-in-out",
          }}
        />
      </Box>
      <Typography
        variant="body2"
        sx={{ color: "text.main", fontWeight: 400, mt: 3 }}
      >
        {percentageIncrease} Increase in {daysText}
      </Typography>
    </Box>
  );
};

export default MetricCard;
