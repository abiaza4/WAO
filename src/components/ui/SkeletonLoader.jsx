import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export const CardSkeleton = () => (
  <div className="bg-white rounded-lg p-4 shadow-md">
    <Skeleton height={200} className="mb-4" />
    <Skeleton height={24} width="80%" className="mb-2" />
    <Skeleton height={16} count={3} />
  </div>
);

export const ImageSkeleton = ({ className = '' }) => (
  <Skeleton className={className} />
);

export const TextSkeleton = ({ lines = 3 }) => (
  <div>
    <Skeleton height={20} width="100%" className="mb-2" />
    {Array.from({ length: lines - 1 }).map((_, i) => (
      <Skeleton key={i} height={16} width={`${80 - i * 10}%`} className="mb-2" />
    ))}
  </div>
);

export const ProfileSkeleton = () => (
  <div className="flex items-center gap-4">
    <Skeleton circle height={48} width={48} />
    <div>
      <Skeleton height={16} width={120} className="mb-1" />
      <Skeleton height={14} width={80} />
    </div>
  </div>
);

export const BlogCardSkeleton = () => (
  <div className="bg-white rounded-lg overflow-hidden shadow-md">
    <Skeleton height={200} />
    <div className="p-4">
      <Skeleton height={24} width="80%" className="mb-2" />
      <Skeleton height={16} count={2} className="mb-2" />
      <Skeleton height={14} width={100} />
    </div>
  </div>
);

export const EventCardSkeleton = () => (
  <div className="bg-white rounded-lg p-6 shadow-md">
    <Skeleton height={16} width={100} className="mb-2" />
    <Skeleton height={24} width="80%" className="mb-3" />
    <Skeleton height={16} count={2} />
  </div>
);

export default {
  CardSkeleton,
  ImageSkeleton,
  TextSkeleton,
  ProfileSkeleton,
  BlogCardSkeleton,
  EventCardSkeleton
};