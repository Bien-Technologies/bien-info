import { ZoomImage } from './ZoomImage';
import sizes from '@/data/screenSizes.json';
import './elevate-screens.css';

const screens = {
  'web-voice-practice': ['practice session', 'A learner and an AI operations director discuss a delivery problem during practice.'],
  'phone-text-practice': ['text practice session', 'A written conversation with an AI character and a field for the learner’s reply.'],
  'web-my-team': ['team dashboard', 'Manager dashboard with practice activity, assignments and reviews waiting.'],
  'phone-my-team': ['mobile team dashboard', 'Team activity, pending reviews and overdue assignments on a phone.'],
  'web-feedback': ['feedback report', 'A learner’s feedback report with a practice score and a breakdown of the assessed criteria.'],
  'phone-feedback': ['mobile feedback report', 'Feedback on a practice session with a score and areas for improvement.'],
  'web-scenario-brief': ['scenario brief', 'A practice brief showing the situation and the goals for a customer renewal conversation.'],
  'car-coaching-summary': ['car audio player', 'A coaching summary playing on an Android car display.'],
  'watch-my-practice': ['watch display', 'My practice on a watch showing today’s practice status.'],
  'phone-recording-transcript': ['recording and transcript', 'A practice recording and its conversation transcript on a phone.'],
  'phone-progress': ['progress report', 'A learner’s practice activity and progress on a phone.'],
} as const;

type Shot = keyof typeof screens;
const file = (name: Shot, format='webp') => '/elevate/screens/' + name + '.' + format;
export function ProductShot({name,phone,grouped=false,priority=false}:{
  name: Shot; phone?: Shot; grouped?: boolean; priority?: boolean;
}) {
  const [width,height] = sizes[name];
  const [label,alt] = screens[name];
  const visual = <ZoomImage name={name} title={label} source={file(name)} alt={alt}
    width={width} height={height} mobile={phone ? sizes[phone] : null}
    phoneSource={phone && file(phone)} phoneAlt={phone && screens[phone][1]}>
    <picture>
      {phone && ['avif','webp'].map(format => <source key={format} media="(max-width:639px)"
        type={'image/'+format} width={sizes[phone][0]} height={sizes[phone][1]} srcSet={file(phone,format)} />)}
      <source type="image/avif" srcSet={file(name,'avif')} />
      <img src={file(name)} alt={alt} width={width} height={height}
        loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'}/>
    </picture>
  </ZoomImage>;
  return grouped ? <div className="product-shot">{visual}</div> :
    <figure className="product-shot">{visual}<figcaption>Bien Elevate, beta. Sample data.</figcaption></figure>;
}
