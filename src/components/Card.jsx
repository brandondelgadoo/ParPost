import './Card.css'
import { Link } from 'react-router-dom'

const Card = (props) => {
  const getTimeAgo = (isoString) => {
    const now = new Date();
    const past = new Date(isoString);
    const diffMs = now - past;
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);
    const diffWeek = Math.floor(diffDay / 7);
    const diffMonth = Math.floor(diffDay / 30);
    const diffYear = Math.floor(diffDay / 365);

    const formatUnit = (value, singular, plural) => value === 1 ? singular : plural;

    if (diffSec < 60) return `${diffSec} ${formatUnit(diffSec, 'second', 'seconds')} ago`;
    if (diffMin < 60) return `${diffMin} ${formatUnit(diffMin, 'minute', 'minutes')} ago`;
    if (diffHour < 24) return `${diffHour} ${formatUnit(diffHour, 'hour', 'hours')} ago`;
    if (diffDay < 7) return `${diffDay} ${formatUnit(diffDay, 'day', 'days')} ago`;
    if (diffWeek < 4) return `${diffWeek} ${formatUnit(diffWeek, 'week', 'weeks')} ago`;
    if (diffMonth < 12) return `${diffMonth} ${formatUnit(diffMonth, 'month', 'months')} ago`;
    return `${diffYear} ${formatUnit(diffYear, 'year', 'years')} ago`;
  };

  return (
    <div className="card">
      <Link to={`/postDetail/${props.id}`} className="card-link">
        <h1>{props.title}</h1>
        <h4>{props.upvotes} upvotes</h4>
        <p>Posted {getTimeAgo(props.time)}</p>
      </Link>
    </div>
  )
}

export default Card