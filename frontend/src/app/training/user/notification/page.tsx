"use client";
const notification = [
  {
    id: 1,
    title: "New Course Available",
    description: "A new course is available for you to enroll in.",
    createdAt: "2021-01-01",
    read: false,
  },
];

const NotificationPage = () => {
  return (
    <div className="flex flex-col gap-2 lg:pl-8">
      <div className="">
        <h1 className="text-3xl font-bold mb-8">Notification</h1>
      </div>
      <div className="flex flex-col gap-2 max-w-md">
        {notification.length === 0 ? (
          <div className="flex flex-col gap-2">
            <p className="text-base text-black-80 font-medium">
              No notification found
            </p>
          </div>
        ) : (
          notification.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-2 border-b border-gray-200 py-4"
            >
              <p className="text-base text-black-80 font-medium">
                {item.description}
              </p>
              <div className="flex flex-row gap-2">
                <p className="text-sm text-black-40 font-bold">
                  Last{" "}
                  {new Date(item.createdAt).toLocaleDateString("en-US", {
                    weekday: "long",
                    hour: "numeric",
                    minute: "numeric",
                    hour12: true,
                  })}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationPage;
