import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


export interface Job {
  id: string;
  title: string;
  description: string;
  responsibilities: string;
  idealCandidate: string;
  opType: string;
  startDate: string;
  endDate: string;
  deadline: string;
  whenAndWhere: string;
  location: string[];
  categories: string[];
  requiredSkills: string[];
  createdBy: string;
  datePosted: string;
  orgName: string;
  logoUrl: string;
  orgPrimaryPhone: string;
  orgEmail: string;
}


interface JobResponse {
    data: Job[];
}

interface SingleJobResponse {
    data: Job;
}


// export const jobApi = createApi({
//     reducerPath: "jobs" , 
//     baseQuery: fetchBaseQuery({baseUrl: "https://akil-backend.onrender.com"}),
//     endpoints: (builder) => ({
//         getAllJobs: builder.query<JobResponse,void> ({
//         query: () => '/opportunities/search',

//        }),
       
//        getJobById: builder.query<SingleJobResponse , string> ({
//         query: (id) =>`/opportunities/${id}`
//        })
//     }),
// });

// export const { useGetAllJobsQuery , useGetJobByIdQuery} = jobApi



export const apiData = createApi({
    reducerPath: "authApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://akil-backend.onrender.com"
    }),
    endpoints: (builder) =>({
        getAllJobs: builder.query<JobResponse,void> ({
        query: () => '/opportunities/search',

       }),

       getJobById: builder.query<SingleJobResponse , string> ({
        query: (id) =>`/opportunities/${id}`
       }),

        signup:builder.mutation({
            query: (userData) =>({
                url: '/signup',
                method: 'POST',
                body: userData,
            }),
        }),
        login:builder.mutation({
            query: (Credential) =>({
                url: '/login',
                method: 'POST',
                body: Credential,
            }),
        }),
        verifyEmail:builder.mutation({
            query: (userData) =>({
                url: '/verify-email',
                method: 'POST',
                body: userData,
            }),
        }),
    })
})

export const {useSignupMutation , useLoginMutation ,useVerifyEmailMutation , useGetAllJobsQuery , useGetJobByIdQuery} = apiData







