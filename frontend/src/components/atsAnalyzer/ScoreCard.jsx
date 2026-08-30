import ProgressCircle from './ProgressCircle.jsx'

function ScoreCard({ label, value, helper }) {
  return (
    <article className="rounded-lg border border-[#dfe6df] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-[#17211d]">{label}</h3>
          <p className="mt-2 text-sm leading-6 text-[#62716a]">{helper}</p>
        </div>
        <ProgressCircle value={value} size={86} stroke={8} />
      </div>
    </article>
  )
}

export default ScoreCard
