import { Link } from 'react-router-dom'
import { routes } from '../../utils/routes.js'

function ResumeCard({ resume }) {
  return (
    <Link
      to={`${routes.resumeBuilder}?id=${resume.id}`}
      className="block"
    >
      <article className="rounded-lg border border-[#dfe6df] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-[#17211d]">
              {resume.title}
            </h3>

            <p className="mt-2 text-sm text-[#62716a]">
              {resume.role}
            </p>
          </div>

          <span className="rounded-full bg-[#fee3da] px-2.5 py-1 text-xs font-semibold text-[#a2432d]">
            {resume.score}% Complete
          </span>
        </div>

        <div className="mt-5 h-2 rounded-full bg-[#edf2ee]">
          <div
            className="h-2 rounded-full bg-[#2f7a66]"
            style={{
              width: `${resume.score}%`,
            }}
          />
        </div>

        <p className="mt-4 text-xs font-medium text-[#8a978f]">
          Edited {resume.updated}
        </p>
      </article>
    </Link>
  )
}

export default ResumeCard