import { Skeleton } from "@mui/material";

export default function MovieSkeleton({ count = 8 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-xl aspect-[2/3]  overflow-hidden bg-white/10 flex flex-col shadow-lg"
        >
          {/* Poster Skeleton */}
          <Skeleton
            variant="rectangular"
            height={300}
            animation="wave"
            sx={{ borderRadius: "12px 12px 0 0" }}
          />

          {/* Content Skeleton */}
          <div className="p-4 hidden md:flex  flex-col flex-1 justify-between">
            {/* Movie title */}
            <Skeleton height={24} width="60%" animation="wave" />

            {/* Release date: Vote average */}
            <div className="flex gap-3 mt-2">
              <Skeleton height={16} width="25%" animation="wave" />
              <Skeleton height={16} width="15%" animation="wave" />
            </div>

            {/* overview */}
            <Skeleton
              height={35}
              width="90%"
              className="mt-4 rounded-full"
              animation="wave"
            />
          </div>
        </div>
      ))}
    </>
  );
}
