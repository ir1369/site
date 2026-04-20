import { IExperience } from "../data/resume";

export default function ExperienceCard({ experience }: { experience: IExperience }) {
  return (
    <div className="mb-4 bg-white dark:bg-gray-800 p-5 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
      <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400">{experience.role}</h3>
      <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-1">
        <span>{experience.organization}</span>
        <span>{experience.duration}</span>
      </div>
      {experience.description && <p className="mt-2 text-gray-700 dark:text-gray-300">{experience.description}</p>}
    </div>
  );
}
