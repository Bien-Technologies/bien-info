import { existsSync } from 'node:fs';
import { review } from '@/data/pilot';
import { ZoomImage } from './ZoomImage';

const recording = false;
export const scoring = 'Practice sessions are scored automatically. When a result needs review, a person decides.';
export function RecordingNotice() {
  return recording || review ? <p>Voice practice sessions are recorded. You'll be told before a session starts. {!recording && <small className="preview-gap">Awaiting confirmation</small>}</p> : null;
}
export const screensReady = existsSync('public/elevate/manifest.json');
const screens = {
  voice: { w:2700, h:1430, mobile:[1190,1625], title:'Practise a realistic conversation', text:'Speak or write with an AI character who responds to what you say.', alt:'A practice conversation in Bien Elevate with Sarah Whitfield, an AI-generated operations director, about late deliveries.' },
  scenario: { w:2080, h:1000, mobile:null, title:'Start with a clear brief', text:'Each scenario explains the situation, your goals and what you can offer.', alt:'A Bien Elevate scenario brief with three goals for a customer renewal conversation.' },
  feedback: { w:2980, h:1390, mobile:[1230,1110], title:'See what went well and what to try next', text:'Review the score, the criteria and the transcript after each session.', alt:'A Bien Elevate feedback page showing a practice score of 84 out of 100.' },
  team: { w:2980, h:1210, mobile:null, title:"Follow your team's practice", text:'Managers can assign practice and see which sessions need a review.', alt:'The My team page in Bien Elevate with sample figures for reviews, assignments and completed sessions.' }
};
type Screen = keyof typeof screens;
export function ScreenShot({name}:{name:Screen}) {
  if (!screensReady) return null;
  const {mobile,w,h,alt,title} = screens[name];
  const hero = name === 'voice';
  const sizes = '(max-width: 880px) 92vw, (max-width: 1300px) 51vw, 680px';
  const set = (format:string, phone=false) => (phone?[640,960]:[640,960,1440,1920]).map(width =>
    '/elevate/'+(phone?'phone-':'')+name+'-'+width+'.'+format+' '+width+'w').join(', ');
  const picture = <picture>
    {mobile && ['avif','webp'].map(format => <source key={format} media="(max-width:639px)" type={'image/'+format}
      srcSet={set(format,true)} sizes="92vw" width={mobile[0]} height={mobile[1]} />)}
    <source type="image/avif" sizes={sizes} srcSet={set('avif')} />
    <img width={w} height={h} src={'/elevate/'+name+'-960.webp'} sizes={sizes} srcSet={set('webp')} alt={alt}
      loading={hero?'eager':'lazy'} fetchPriority={hero?'high':'auto'} />
  </picture>;
  return <figure className="screen">{mobile ? picture : <ZoomImage name={name} title={title} alt={alt}>{picture}</ZoomImage>}
    <figcaption>Bien Elevate, beta. Sample data.</figcaption>
  </figure>;
}
export function VoicePractice() {
  return <div className="voice-practice"><ScreenShot name="voice" /><h2>{screens.voice.title}</h2><p>{screens.voice.text}</p><RecordingNotice /></div>;
}
export function Walkthrough() {
  return <section className="walkthrough"><h2>See Bien Elevate</h2>
    {(['scenario','feedback','team'] as const).map(name => <div className="screen-row" key={name}>
      <div><h3>{screens[name].title}</h3><p>{screens[name].text}</p>{name==='feedback' && <p>{scoring}</p>}</div>
      <ScreenShot name={name} />
    </div>)}
  </section>;
}
