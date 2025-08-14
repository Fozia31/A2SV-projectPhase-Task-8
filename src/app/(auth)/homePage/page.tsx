
"use client";
import JobCard from "@/components/JobCard"
import {useGetAllJobsQuery , Job } from '@/api/apiData';


export default function Home() {

  const {data , isError , isLoading} = useGetAllJobsQuery();
  console.log(data)

    if (isLoading) {
      return (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center w-80">
            <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-blue-500 border-opacity-50 mx-auto mb-4"></div>
            <p className="text-gray-800 text-lg font-medium">Loading jobs...</p>
          </div>
        </div>
      );
    }
  
    if (isError) {
      return (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center w-80">
            <h2 className="text-xl font-semibold text-red-600 mb-2">Oops! Something went wrong</h2>
            <p className="text-sm text-gray-600">We couldn&apos;t load the job details. Please try again later.</p>
          </div>
        </div>
      );
    }
  return(
      <div className="">
        <h1 className="font-bold text-[25px] mt-10 ml-10 align-center justify-center text-black">
        Opportunities
      </h1>
      <div className="flex text-black">
        <p className="ml-10 mb-6 text-gray-500"> showing 73 results</p>
        <p className="ml-230 mt-0">sorted by: Most relevant</p>
      </div>
        <div className="ml-15">
        {data?.data?.map((job: Job) => (
          < JobCard key={job.id} job={job} />
        )) }
    </div>
      </div>
    
  );
}


