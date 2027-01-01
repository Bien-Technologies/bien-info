import { existsSync } from 'node:fs';
import { review } from '@/data/pilot';
import { ZoomImage } from './ZoomImage';
import './elevate-screens.css';

import { productApprovals } from '@/data/productApprovals';
const recording = productApprovals[38];
export const scoring = 'Elevate scores practice against the scenario criteria and sends flagged results to a person for review.';
export function RecordingNotice() {
  return recording || review ? <p>Before recording voice practice, Elevate asks for your consent. You can practise by text instead. {!recording && <small className="preview-gap">Awaiting confirmation · 38</small>}</p> : null;
}
export const screensReady = existsSync('public/elevate/manifest.json');
const screens = {
  voice: { w:2700, h:1430, mobile:[1190,1625], title:'Practise a realistic conversation', text:'Speak or write with an AI character who responds to what you say.', alt:'A practice conversation in Bien Elevate with Sarah Whitfield, an AI-generated operations director, about late deliveries.' },
  scenario: { w:2080, h:1000, mobile:null, title:'Create your own practice session', text:'Managers and workspace admins can write the brief and set the assessment criteria. For a renewal call, the goal might be to agree a next step before Friday.', alt:'A Bien Elevate scenario brief with three goals for a customer renewal conversation.' },
  feedback: { w:2980, h:1390, mobile:[1230,1110], title:'See what went well and what to try next', text:'Review the score, the criteria and the transcript after each session.', alt:'A Bien Elevate feedback page showing a practice score of 84 out of 100.' },
  team: { w:2980, h:1210, mobile:[1210,1470], title:"Coach each person on what to practise next", text:'Managers can review their team’s practice sessions, agree a coaching plan and recommend a follow-up conversation. Managers and workspace admins can combine lessons and roleplays into a practice path, assign it and set due dates.', alt:'The My team page in Bien Elevate with sample figures for reviews and assignments.' }
};
type Screen = keyof typeof screens;
export function ScreenShot({name, wide=false}:{name:Screen; wide?:boolean}) {
  if (!screensReady) return null;
  const {mobile,w,h,alt} = screens[name];
  const hero = name === 'voice';
  const sizes = wide ? 'min(92vw, 1100px)' : '(max-width: 880px) 92vw, min(56vw, 720px)';
  const set = (format:string, phone=false) => (phone?[640,960]:[640,960,1440,1920]).map(width =>
    '/elevate/'+(phone?'phone-':'')+name+'-'+width+'.'+format+' '+width+'w').join(', ');
  const picture = <picture>
    {mobile && ['avif','webp'].map(format => <source key={format} media="(max-width:639px)" type={'image/'+format}
      srcSet={set(format,true)} sizes="92vw" width={mobile[0]} height={mobile[1]} />)}
    <source type="image/avif" sizes={sizes} srcSet={set('avif')} />
    <img width={w} height={h} src={'/elevate/'+name+'-960.webp'} sizes={sizes} srcSet={set('webp')} alt={alt}
      loading={hero?'eager':'lazy'} fetchPriority={hero?'high':'auto'} />
  </picture>;
  return <figure className={'screen screen-' + name}>{name === 'voice' ? picture :
    <ZoomImage name={name} alt={alt} width={w} height={h} mobile={mobile}>{picture}</ZoomImage>}
    <figcaption>Bien Elevate, beta. Sample data.</figcaption>
  </figure>;
}
export function VoicePractice() {
  return <div className="voice-practice"><ScreenShot name="voice" /><h2>{screens.voice.title}</h2><p>{screens.voice.text}</p><RecordingNotice /></div>;
}
export function Walkthrough() {
  return <section className="walkthrough"><h2>From practice to coaching</h2>
    {(['scenario','feedback','team'] as const).map(name => <div className="screen-step" key={name}>
      <div><h3>{screens[name].title}</h3><p>{screens[name].text}</p>{name==='feedback' && <p>{scoring}</p>}</div>
      {name === 'scenario' && <ol className="brief-goals">
        <li>Acknowledge what last week meant for her stores</li>
        <li>Explain what happened and what has changed</li>
        <li>Agree one next step before Friday</li>
      </ol>}
      <ScreenShot name={name} wide />
    </div>)}
  </section>;
}

const devices = {
  'phone-scenarios': [640, 1387, 'Elevate practice recommendations on a phone'],
  'phone-feedback': [640, 1387, 'Feedback on a phone with scores by skill'],
  'car-coaching': [1280, 720, 'Coaching summaries available for playback in Android Auto'],
  'watch-ready': [422, 514, 'Apple Watch showing today’s practice status'],
} as const;

function DeviceScreen({name}: {name: keyof typeof devices}) {
  const [width, height, alt] = devices[name];
  const source = '/elevate/' + name + '.webp';
  return <ZoomImage name={name} alt={alt} width={width} height={height} source={source} mobile={null}>
    <img src={source} width={width} height={height} alt={alt} loading="lazy" />
  </ZoomImage>;
}

export function MobilePractice() {
  return <div className="wash">
    <section className="mobile-practice" aria-labelledby="mobile-practice-title">
      <h2 id="mobile-practice-title">Keep practising away from your desk</h2>
      <div className="practice-devices">
        <div className="practice-phone">
          <div className="practice-pair">
            <DeviceScreen name="phone-scenarios" />
            <DeviceScreen name="phone-feedback" />
          </div>
          <h3>On your phone</h3>
          <p>Rehearse a conversation before your next meeting. Afterwards, review your feedback by skill and choose what to practise next.</p>
        </div>
        <div className="practice-playback">
          <div>
            <DeviceScreen name="car-coaching" />
            <h3>In the car</h3>
            <p>Enable playback in the app to listen to a practice recording or coaching summary through Android Auto on a compatible device.</p>
          </div>
          <div className="practice-watch">
            <DeviceScreen name="watch-ready" />
            <div>
              <h3>On Apple Watch</h3>
              <p>Check whether you started a practice session today (UTC). Turn on “Share with my watch” in the Elevate app’s settings on your iPhone and keep the page open. Elevate shares this status for up to 30 seconds.</p>
            </div>
          </div>
        </div>
      </div>
      <p className="device-caption">Bien Elevate, beta. Sample data. Availability depends on your device and workspace.</p>
    </section>
  </div>;
}
