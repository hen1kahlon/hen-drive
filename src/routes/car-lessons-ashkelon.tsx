import { createFileRoute, redirect } from "@tanstack/react-router";

// Car lessons currently take place in Holon / Bat Yam.
// The old Ashkelon URL permanently redirects to the new page.
export const Route = createFileRoute("/car-lessons-ashkelon")({
  beforeLoad: () => {
    throw redirect({ to: "/car-lessons-holon-bat-yam", statusCode: 301 });
  },
});
