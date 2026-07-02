function DashboardStats({ tasks }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  const stats = [
    {
      label: "Total Tasks",
      value: totalTasks,
      caption: "All your tasks",
      tone: "blue",
      icon: "#"
    },
    {
      label: "Completed Tasks",
      value: completedTasks,
      caption: "Tasks completed",
      tone: "green",
      icon: "OK"
    },
    {
      label: "Pending Tasks",
      value: pendingTasks,
      caption: "Tasks pending",
      tone: "orange",
      icon: "!"
    }
  ];

  return (
    <section className="stats-grid" aria-label="Task statistics">
      {stats.map((stat) => (
        <article className={`stat-card ${stat.tone}`} key={stat.label}>
          <span className="stat-icon">{stat.icon}</span>
          <div>
            <p>{stat.label}</p>
            <strong>{stat.value}</strong>
            <small>{stat.caption}</small>
          </div>
        </article>
      ))}
    </section>
  );
}

export default DashboardStats;
