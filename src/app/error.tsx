"use client";

import Link from "next/link";

interface errorProps {
  error: Error;
  reset: () => void;
}
const ErrorPage = ({ error, reset }: errorProps) => {
  return (
    <div className="pt-7 text-center">
      <div className="text-3xl text-red-600 font-semibold">
        Somthing Went Wrong
      </div>
      <h2 className="text-gray-700 my-3 text-xl">
        Error Message: {error.message}
      </h2>
      <button
        onClick={() => reset()}
        className="bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
      >
        try again
      </button>
      <Link href="/" className="text-xl underline text-blue-700 block mt-6">
        Go to Home Page
      </Link>
    </div>
  );
};

export default ErrorPage;
