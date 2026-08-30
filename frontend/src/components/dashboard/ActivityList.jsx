function ActivityList({ activities }) {
  return (
    <section className="rounded-lg border border-[#dfe6df] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">Timeline</p>
          <h2 className="mt-2 text-lg font-semibold text-[#17211d]">Recent activity</h2>
        </div>
      </div>
      <div className="mt-6 space-y-5">
        {activities.map((activity, index) => (
          <div key={activity.title} className="relative pl-6">
            <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-[#2f7a66] ring-4 ring-[#e3f4ec]" />
            {index < activities.length - 1 ? (
              <span className="absolute bottom-[-1.25rem] left-[5px] top-5 w-px bg-[#dfe6df]" />
            ) : null}
            <div>
              <p className="text-sm font-semibold text-[#17211d]">{activity.title}</p>
              <p className="mt-1 text-sm text-[#62716a]">{activity.description}</p>
              <p className="mt-2 text-xs font-medium text-[#8a978f]">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ActivityList
