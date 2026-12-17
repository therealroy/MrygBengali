import { Link } from 'react-router-dom';
import TimeAgo from '../common/TimeAgo';
import { toBn } from '../../utils/bn';
import { articleUrl } from '../../utils/urls';
import { catLabel } from '../../i18n/translate';

/** Numbered headline (trending / "more news" lists). Was tplNum(). */
export default function NumItem({ news: n, index }) {
  return (
    <div className="num-item">
      <span className="num" aria-hidden="true">{toBn(index + 1)}</span>
      <div>
        <h3 className="headline"><Link to={articleUrl(n)}>{n.title}</Link></h3>
        <div className="meta"><span>{catLabel(n.category)}</span><span><TimeAgo date={n.publishedAt} /></span></div>
      </div>
    </div>
  );
}
