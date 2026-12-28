
export default function StatCard({ icon: Icon, title, value, description }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">
        <Icon size={22} />
      </div>

      <p>{title}</p>
      <h2>{value}</h2>
      <small>{description}</small>
    </div>
  );
}
