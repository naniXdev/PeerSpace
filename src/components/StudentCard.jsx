
function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

function StudentCard({ student }) {
  const { id, name, email, course } = student;

  return (
    <article className="student-card">
      <div className="student-card__top">
        <div
          className="student-card__avatar"
          aria-label={`Initials of ${name}`}
        >
          {getInitials(name)}
        </div>

        <span className="student-card__id" title="Student ID">
          {id}
        </span>
      </div>

      <h3 className="student-card__name">{name}</h3>

      <p className="student-card__course">
        <span className="student-card__course-dot" aria-hidden="true" />
        {course}
      </p>

      <a className="student-card__email" href={`mailto:${email}`}>
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="5"
            width="18"
            height="14"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="m4 7 8 6 8-6"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {email}
      </a>
    </article>
  );
}

export default StudentCard;
