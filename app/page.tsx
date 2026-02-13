import UsersPage from "@/components/table/UsersPage";
import { Suspense } from "react";

export default function Page() {
  return (
    <Suspense fallback={<div className="flex justify-center items-center">Loading...</div>}>
      <UsersPage />
    </Suspense>
  );
}
