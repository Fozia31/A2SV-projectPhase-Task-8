
"use client";

import { useParams } from "next/navigation";
import { useGetJobByIdQuery} from "@/api/apiData";
import Image from "next/image";

const JobDetailsPage = () => {

  const { id } = useParams();
  const { data, isLoading, isError } = useGetJobByIdQuery(id as string);
  const job = data?.data;

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-lg p-6 text-center w-80">
          <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-blue-500 border-opacity-50 mx-auto mb-4"></div>
          <p className="text-gray-800 text-lg font-medium">Loading job details...</p>
        </div>
      </div>
    );
  }

  if (isError || !job) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-lg p-6 text-center w-80">
          <h2 className="text-xl font-semibold text-red-600 mb-2">Oops! Something went wrong</h2>
          <p className="text-sm text-gray-600">We couldn&apos;t load the job details. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex text-black ml-15">
      <div className="mr-15">
        <div className="w-270 h-30">
          <h1 className="font-bold text-xl text mt-4 mb-2"> Description </h1>
          <h1 className="text-black mb-2">{job.description}</h1>
        </div>
        
        {job.responsibilities && (
        <div className="mb-6">
          <h3 className="text-xl font-semibold mt-3 mb-2">Responsibilities:</h3>
          <ul className="">
            {job.responsibilities.split('.').map((resp, index) => {
              const trimmed = resp.trim();
              return trimmed ? (
                <li key={index} className="flex flex-wrap gap-2">
                  <Image
                src="/right.png"
                alt="Right"
                width={25}
                height={25}
                className=" m-0 p-0 "
              />
              <span className="mt-1">{trimmed}.</span>
              </li> 
              ) : null;
            })}
          </ul>
        </div>
      )}


        <div className="w-270 h-30">
          <h1 className="font-bold text-xl text mt-3 mb-1"> idealCandidate </h1>
          <h1 className="">● {job.idealCandidate}</h1>
        </div>
        <div className="where">
          <h1 className="font-bold text-xl mt-1 mb-3"> when & where </h1>
          <p className="flex">
            <Image
              src="/location.png"
              alt="Location"
              width={35}
              height={35}
              className="mr-3 m-0 p-0"
            />{" "}
            <span className="mt-2">{job.whenAndWhere}</span>{" "}
          </p>
        </div>
      </div>

      <div>
        <div className="about">
          <h1 className="font-bold text-xl mt-7 mb-5"> About </h1>
          <div className="flex mb-3">
            {" "}
            <Image
              src="/plus.png"
              alt="plus"
              width={35}
              height={13}
              className="mr-3"
            />{" "}
            <div>
              <span className="text-gray-500">posted_on</span>{" "}
              <p>{job.datePosted}</p>
            </div>
          </div>
          <div className="flex mb-3">
            {" "}
            <Image
              src="/fire.png"
              alt="fire"
              width={35}
              height={13}
              className="mr-3"
            />{" "}
            <p>
              <span className="text-gray-500">deadline</span>{" "}
              <span>{job.deadline}</span>
            </p>
          </div>
          <div className="flex mb-3">
            {" "}
            <Image
              src="/location.png"
              alt="location"
              width={35}
              height={13}
              className="mr-3"
            />{" "}
            <p>
              <span className="text-gray-500">location</span>{" "}
              <span>{job.location}</span>
            </p>
          </div>
          <div className="flex mb-3">
            {" "}
            <Image
              src="/calander.png"
              alt="calander"
              width={35}
              height={13}
              className="mr-3"
            />{" "}
            <p>
              <span className="text-gray-500">start_date</span>{" "}
              <span>{job.startDate}</span>
            </p>
          </div>
          <div className="flex mb-3">
            {" "}
            <Image
              src="/calander.png"
              alt="calander"
              width={35}
              height={13}
              className="mr-3"
            />{" "}
            <p>
              <span className="text-gray-500">end_date</span>{" "}
              <span>{job.endDate}</span>
            </p>
          </div>

          {Array.isArray(job.categories) && job.categories.length > 0 && (
          <div className="mb-4">
            <h3 className="text-lg font-semibold">Categories:</h3>
            <ul className="flex flex-wrap gap-2">
              {job.categories.map((category, index) => (
                <li key={index} className="border text-green-500 border-green-700 text-center rounded-full px-3 py-1 bg-green-200">{category}</li>
              ))}
            </ul>
          </div>
        )}

        {Array.isArray(job.requiredSkills) && job.categories.length > 0 && (
        <div className="mb-4">
          <h3 className="text-lg font-semibold">required_skills:</h3>
          <ul className="flex flex-wrap gap-2">
            {job.requiredSkills.map((skill, index) => (
              <li key={index} className="border text-purple-500 border-purple-700 rounded-full px-3 py-1 bg-purple-300" >{skill}</li>
            ))}
          </ul>
        </div>
      )}

        </div>
      </div>
    </div>


  );
};

export default JobDetailsPage;

