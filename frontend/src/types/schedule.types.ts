export interface Schedule {
  id: string;
  _id: string;
  course: {
    title: string;
    price: number;
    slug: string;
  };
  start_date: string;
  end_date: string;
  time: string;
}

export interface ScheduleDetailResponse {
  status: "success" | "error";
  message: string;
  data: {
    schedules: Schedule;
  };
}
